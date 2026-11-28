
const MTAB3_VARIATOR_MODE_RANGES = [
  { from: 20000, to: 29999, mode: "V-2" },
  { from: 30000, to: 39999, mode: "V-3" },
  { from: 40000, to: 49999, mode: "V-4" },
  { from: 50000, to: 59999, mode: "V-5" },
  { from: 60000, to: 69999, mode: "V-6" },
  { from: 70000, to: 79999, mode: "V-7" },
  { from: 80000, to: 89999, mode: "V-8" },
  { from: 90000, to: 99999, mode: "V-9" }
];

function mtab3VariatorMode(currentNum) {
  for (let i = 0; i < MTAB3_VARIATOR_MODE_RANGES.length; i++) {
    const range = MTAB3_VARIATOR_MODE_RANGES[i];
    if (currentNum >= range.from && currentNum <= range.to) {
      return range.mode;
    }
  }
  throw new Error("mtab3: нет режима variator для ячейки " + currentNum);
}

function mtab3CellName(num) {
  return "c" + String(num).padStart(6, "0");
}

function mtab3FirstDigits(hexString, count) {
  let digits = "";
  for (let i = 0; i < hexString.length && digits.length < count; i++) {
    if (isDigit(hexString[i])) {
      digits += hexString[i];
    }
  }
  return digits;
}

function mtab3FirstDigitInString(str) {
  for (let i = 0; i < str.length; i++) {
    if (isDigit(str[i])) {
      return parseInt(str[i], 10);
    }
  }
  return null;
}

function mtab3FillOneCell(currentNum, incomingHashHex, ftab, mtab) {
  const prevNum = currentNum - 1;
  const mode = mtab3VariatorMode(currentNum);

  f33(incomingHashHex, ftab);

  const digits12 = mtab3FirstDigits(incomingHashHex, 12);

  const forVariator = digits12.slice(0, 4);
  const variatorResult = variator(forVariator, mode);
  const vn1 = variatorResult[0];
  const vn2 = variatorResult[1];

  const in1 = digits12.slice(4, 8);
  const in2 = digits12.slice(8, 12);

  const CP1 = mtab3CellName(parseInt(vn1 + in1, 10));
  const CP2 = mtab3CellName(parseInt(vn2 + in2, 10));

  const digitCP1 = mtab3FirstDigitInString(mtab[CP1]);
  const digitCP2 = mtab3FirstDigitInString(mtab[CP2]);

  let shift;

  if (digitCP1 === null && digitCP2 === null) {

    shift = parseInt(takeReserve(ftab, 2), 10);
  } else if (digitCP1 === null) {
    shift = digitCP2;
  } else if (digitCP2 === null) {
    shift = digitCP1;
  } else if (digitCP1 === 0 && digitCP2 === 0) {

    shift = parseInt(takeReserve(ftab, 2), 10);
  } else {
    shift = digitCP1 + digitCP2;
  }

  while (shift === 0) {
    shift = parseInt(takeReserve(ftab, 2), 10);
  }

  const shiftTargetNum = prevNum - (shift - 1);
  const shiftTargetName = mtab3CellName(shiftTargetNum);
  const shiftTargetValue = mtab[shiftTargetName];

  const sum1 = camo64(mtab[CP1], mtab[CP2], "Var1");
  const finalResult = camo64(sum1, shiftTargetValue, "Var1");

  const currentCellName = mtab3CellName(currentNum);
  mtab[currentCellName] = finalResult;

  return finalResult;
}

function mtab3(inputBase64, ftab, mtab) {
  let current = inputBase64;

  for (let num = 20000; num <= 99999; num++) {
    reportMegatabProgress(num);
    const hexHash = sha3_512(current);

    current = mtab3FillOneCell(num, hexHash, ftab, mtab);
  }

  return current;
}
