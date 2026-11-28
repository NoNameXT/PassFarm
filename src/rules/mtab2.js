
const MTAB2_BASE64_ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function mtab2Base64CharIndex(ch) {
  return MTAB2_BASE64_ALPHABET.indexOf(ch);
}

function mtab2CellName(num) {
  return "c" + String(num).padStart(6, "0");
}

function mtab2OnlyDigitsFromHex(hexStr) {
  let digits = "";
  for (let i = 0; i < hexStr.length; i++) {
    if (isDigit(hexStr[i])) digits += hexStr[i];
  }
  return digits;
}

function mtab2BounceCount(start, steps, direction, lastFilled) {
  let pos = start;
  let remaining = steps;
  let dir = direction;

  while (remaining > 0) {
    if (dir === -1) {
      if (pos - 1 < 0) {
        dir = 1;
        pos = 0;
      } else {
        pos = pos - 1;
        remaining--;
      }
    } else {
      if (pos + 1 > lastFilled) {
        dir = -1;
        pos = lastFilled;
      } else {
        pos = pos + 1;
        remaining--;
      }
    }
  }
  return pos;
}

function mtab2FillOneCell(currentNum, incomingHashHex, incomingHashBase64, mtab) {
  const prevNum = currentNum - 1;

  const hexDigits = mtab2OnlyDigitsFromHex(incomingHashHex).slice(0, 7);

  const forVariator = hexDigits.slice(0, 4);
  const variatorResult = variator(forVariator, "V-2");
  const vn1 = variatorResult[0];
  const vn2 = variatorResult[1];

  let T57 = parseInt(hexDigits.slice(4, 7), 10);

  if (T57 === 0) T57 = 1000;

  let cp1Num;
  if (vn1 === "1") {
    cp1Num = mtab2BounceCount(currentNum, T57, -1, prevNum);
  } else {
    cp1Num = mtab2BounceCount(0, T57, 1, prevNum);
  }
  const CP1 = mtab2CellName(cp1Num);

  const first12 = incomingHashBase64.slice(0, 12);
  let digitLine = "";
  for (let i = 0; i < first12.length; i++) {
    digitLine += String(mtab2Base64CharIndex(first12[i]));
  }

  const bigNumber = BigInt(digitLine);
  const divisor = BigInt(prevNum);
  let TOD = Number(bigNumber % divisor);
  if (TOD === 0) TOD = 1000;

  let cp2Num;
  if (vn2 === "0") {
    cp2Num = mtab2BounceCount(0, TOD, 1, prevNum);
  } else {
    cp2Num = mtab2BounceCount(currentNum, TOD, -1, prevNum);
  }
  const CP2 = mtab2CellName(cp2Num);

  const valueCP1 = mtab[CP1];
  const valueCP2 = mtab[CP2];

  const sum1 = camo64(valueCP1, valueCP2, "Var1");
  const finalResult = camo64(sum1, incomingHashBase64, "Var1");

  const currentCellName = mtab2CellName(currentNum);
  mtab[currentCellName] = finalResult;

  return finalResult;
}

function mtab2(inputBase64, ftab, mtab) {
  let current = inputBase64;

  for (let num = 1000; num <= 19999; num++) {
    reportMegatabProgress(num);
    const hexHash = sha3_512(current);
    const hashBytes = hexToBytes(hexHash);
    const base64Hash = bytesToBase64(hashBytes);
    const shortBase64Hash = cute84(base64Hash);

    current = mtab2FillOneCell(num, hexHash, shortBase64Hash, mtab);
  }

  return current;
}
