function mtab1(inputBase64, ftab, mtab) {
  let current = inputBase64;

  for (let i = 0; i < 1000; i++) {
    const hexResult = sha3_512(current);

    f99(hexResult, ftab);

    const base64Result = hexToBase64(hexResult);
    const cellText = cute84(base64Result);

    mtab[cellName(i)] = cellText;

    current = cellText;
  }

  return current;
}
