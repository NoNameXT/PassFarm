function b2b(base64Str) {

  const n = base64Str.length;

  if (n === 0) {
    return [];
  }

  if (!/^[A-Za-z0-9+\/]+$/.test(base64Str)) {
    throw new Error("b2b: в строке есть символы вне алфавита Base64 (знаки '=' тоже не допускаются).");
  }

  if (n < 4) {
    throw new Error("b2b: строка короче 4 символов (" + n + ") не поддерживается.");
  }

  const Osim = n % 4;
  const validLen = n - Osim;


  const ValidBytes = base64ToBytes(base64Str.slice(0, validLen));


  if (Osim === 0) {
    return ValidBytes;
  }

  const ModStart = base64Str.slice(validLen) + base64Str.slice(Osim, 4);
  const Three = base64ToBytes(ModStart);

  let DbyteCount;
  if (Osim === 1) {
    DbyteCount = 1;
  } else if (Osim === 3) {
    DbyteCount = 2;
  } else {
    DbyteCount = Three[2] < 128 ? 1 : 2;
  }

  const HexChars = hesp(Three[0], Three[1], DbyteCount * 2);
  const Dbytes = hexToBytes(HexChars);

  return ValidBytes.concat(Dbytes);
}
