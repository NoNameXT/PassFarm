
function mtab4CellName(num) {
  return "c" + String(num).padStart(6, "0");
}

function mtab4ParseWithZeroRule(str) {
  if (/^0+$/.test(str)) return Math.pow(10, str.length);
  return parseInt(str, 10);
}

function mtab4FirstDigits(hexString, count) {
  let digits = "";
  for (let i = 0; i < hexString.length && digits.length < count; i++) {
    if (isDigit(hexString[i])) digits += hexString[i];
  }
  return digits;
}

function mtab4FillOneCell(currentNum, incomingHashHex, ftab, mtab) {
  const prevNum = currentNum - 1;
  const fxxOut = fxx(incomingHashHex, ftab);
  const digits = mtab4FirstDigits(incomingHashHex, 12);

  const group1 = digits.slice(0, 5);
  const group2 = digits.slice(5, 10);

  let shift1;
  if (/^0+$/.test(group1)) {
    shift1 = 100 * 10; 
  } else {
    shift1 = mtab4ParseWithZeroRule(group1.slice(0, 3)) * mtab4ParseWithZeroRule(group1.slice(3, 5));
  }

  const shift2 = mtab4ParseWithZeroRule(group2.slice(0, 3)) * mtab4ParseWithZeroRule(group2.slice(3, 5));

  const cp1Index = shift1;
  let cp2Index = prevNum - shift2;
  if (cp2Index < 0) cp2Index = 0;

  const CP1 = mtab[mtab4CellName(cp1Index)];
  const CP2 = mtab[mtab4CellName(cp2Index)];

  let finalResult;

  if (fxxOut === null) {
    const thirdStr = digits.slice(10, 12);
    const thirdShift = mtab4ParseWithZeroRule(thirdStr);
    let thirdIndex = prevNum - thirdShift;
    if (thirdIndex < 0) thirdIndex = 0;

    const thirdFlipped = flip(mtab[mtab4CellName(thirdIndex)]);

    const sum1 = camo64(CP1, CP2, "Var1");
    finalResult = camo64(sum1, thirdFlipped, "Var1");
  } else {
    const sum1 = camo64(CP1, CP2, "Var1");
    finalResult = camo64(sum1, fxxOut, "Var2");
  }

  const currentCellName = mtab4CellName(currentNum);
  mtab[currentCellName] = finalResult;

  return finalResult;
}

function mtab4(inputBase64, ftab, mtab) {
  let current = inputBase64;

  for (let num = 100000; num <= 199999; num++) {
    reportMegatabProgress(num);
    const hexHash = sha3_512(current);
    current = mtab4FillOneCell(num, hexHash, ftab, mtab);
  }

  return current;
}
