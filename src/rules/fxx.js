function fxxFirstDigits(hexString, count) {
  let digits = "";
  for (let i = 0; i < hexString.length && digits.length < count; i++) {
    if (isDigit(hexString[i])) digits += hexString[i];
  }
  return digits;
}

function fxx(hexString, ftab) {
  const digits = fxxFirstDigits(hexString, hexString.length); // все цифры, игнорируя буквы
  if (digits.length < 4) return null;

  const first = digits[0];
  const last = digits[digits.length - 1];
  const triggered = (first === '1' && last === '1') || (first === '5' && last === '5');
  if (!triggered) return null;

  ftab.fxxTriggerCount = (ftab.fxxTriggerCount || 0) + 1;

  const F2N = digits[1] + digits[2] + digits[3];
  const lineNumber = parseInt(F2N.slice(0, 2), 10);
  const posDigit = F2N[2];
  const humanPos = posDigit === '0' ? 10 : parseInt(posDigit, 10);
  let curLine = lineNumber;
  let curPos = humanPos - 1;

  const hashBytes = hexToBytes(hexString);
  const base64Str = bytesToBase64(hashBytes);
  const { result: dotted } = pointer(base64Str);

  const chars = dotted.split('');
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === '.') {
      if (curPos >= NUMATRIX[curLine].length) {
        curLine++;
        curPos = 0;
      }
      chars[i] = getNumatrixDigit(curLine, curPos);
      curPos++;
    }
  }
  return chars.join('');
}
