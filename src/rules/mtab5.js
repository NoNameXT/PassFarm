const MTAB5_VARIATOR_MODE_RANGES = [
  { from: 200000, to: 299999, mode: "V-2" },
  { from: 300000, to: 399999, mode: "V-3" },
  { from: 400000, to: 499999, mode: "V-4" },
  { from: 500000, to: 599999, mode: "V-5" },
  { from: 600000, to: 699999, mode: "V-6" },
  { from: 700000, to: 799999, mode: "V-7" },
  { from: 800000, to: 899999, mode: "V-8" },
  { from: 900000, to: 999999, mode: "V-9" }
];

function mtab5VariatorMode(currentNum) {
  for (let i = 0; i < MTAB5_VARIATOR_MODE_RANGES.length; i++) {
    const range = MTAB5_VARIATOR_MODE_RANGES[i];
    if (currentNum >= range.from && currentNum <= range.to) {
      return range.mode;
    }
  }
  throw new Error("mtab5: нет режима variator для ячейки " + currentNum);
}

function mtab5CellName(num) {
  return "c" + String(num).padStart(6, "0");
}

function mtab5FirstDigits(hexString, count) {
  let digits = "";
  for (let i = 0; i < hexString.length && digits.length < count; i++) {
    if (isDigit(hexString[i])) {
      digits += hexString[i];
    }
  }
  return digits;
}

function mtab5FindFirstTwoDigits(str) {
  let digits = "";
  for (let i = 0; i < str.length && digits.length < 2; i++) {
    if (isDigit(str[i])) {
      digits += str[i];
    }
  }
  return digits;
}

function mtab5ParseWithZeroGuard(str) {
  if (/^0+$/.test(str)) {
    return Math.pow(10, str.length);
  }
  return parseInt(str, 10);
}

function mtab5FillOneCell(currentNum, incomingHashHex, ftab, mtab) {
  const prevNum = currentNum - 1;
  const mode = mtab5VariatorMode(currentNum);

  const digits14 = mtab5FirstDigits(incomingHashHex, 14);

  const forVariator = digits14.slice(0, 4);
  const variatorResult = variator(forVariator, mode);
  const vn1 = variatorResult[0];
  const vn2 = variatorResult[1];

  const in1 = digits14.slice(4, 9);
  const in2 = digits14.slice(9, 14);

  const CP1 = mtab5CellName(parseInt(vn1 + in1, 10));
  const CP2 = mtab5CellName(parseInt(vn2 + in2, 10));

  const pairStr1 = mtab5FindFirstTwoDigits(mtab[CP1]);
  const pairStr2 = mtab5FindFirstTwoDigits(mtab[CP2]);

  const isNull1 = pairStr1.length === 0;
  const isNull2 = pairStr2.length === 0;
  const value1 = isNull1 ? null : parseInt(pairStr1, 10);
  const value2 = isNull2 ? null : parseInt(pairStr2, 10);
  const isZero1 = !isNull1 && value1 === 0;
  const isZero2 = !isNull2 && value2 === 0;

  let shift;

  if (isNull1 && isNull2) {

    const reserve3 = takeReserve(ftab, 3);
    shift = mtab5ParseWithZeroGuard(reserve3);

  } else if (isNull1 || isNull2) {

    const foundIsZero = isNull1 ? isZero2 : isZero1;
    const foundValue = isNull1 ? value2 : value1;

    if (foundIsZero) {

      const reserve4 = takeReserve(ftab, 4);
      shift = mtab5ParseWithZeroGuard(reserve4);
    } else {

      shift = foundValue;
    }

  } else if (isZero1 && isZero2) {

    const reserve4 = takeReserve(ftab, 4);
    shift = mtab5ParseWithZeroGuard(reserve4);

  } else if (isZero1 || isZero2) {

    const normalValue = isZero1 ? value2 : value1;
    const reserve2 = takeReserve(ftab, 2);
    const replacedValue = mtab5ParseWithZeroGuard(reserve2);
    shift = normalValue + replacedValue;

  } else {

    shift = value1 + value2;
  }


  const shiftTargetNum = prevNum - (shift - 1);
  const shiftTargetName = mtab5CellName(shiftTargetNum);
  const shiftTargetValue = mtab[shiftTargetName];


  const sum1 = camo64(mtab[CP1], mtab[CP2], "Var1");
  const finalResult = camo64(sum1, shiftTargetValue, "Var1");

  const currentCellName = mtab5CellName(currentNum);
  mtab[currentCellName] = finalResult;

  return finalResult;
}

function mtab5(inputBase64, ftab, mtab) {
  let current = inputBase64;

  for (let num = 200000; num <= 999999; num++) {
    reportMegatabProgress(num);
    const hexHash = sha3_512(current);

    current = mtab5FillOneCell(num, hexHash, ftab, mtab);
  }

  return current;
}
