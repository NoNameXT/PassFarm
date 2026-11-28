function hesp(byte1, byte2, count) {

  if (!Number.isInteger(byte1) || byte1 < 0 || byte1 > 255 ||
      !Number.isInteger(byte2) || byte2 < 0 || byte2 > 255) {
    throw new Error("hesp: на вход нужны два байта (целые числа 0-255), получено: " + byte1 + ", " + byte2);
  }

  const rowIndex = byte1;
  const charIndex = byte2 >> 1;

  return getHematrixChars(rowIndex, charIndex, count);
}
