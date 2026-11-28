function dofin(base64WithDots, ftab) {
  
  const addressDigits = takeReserve(ftab, 3);

  const rowIndex = parseInt(addressDigits.substring(0, 2), 10);
  let position = parseInt(addressDigits[2], 10);
  if (position === 0) {
    position = 10; // "0" означает 10-й символ, а не отсутствие сдвига
  }

  const row = getNumatrixRow(rowIndex); // строка из 20 цифр
  const startIdx = position - 1; // переводим в 0-based индекс
  
  let ten = "";
  for (let i = 0; i < 10; i++) {
    ten += row[(startIdx + i) % row.length];
  }
  
  let nextRowPos = (startIdx + 10) % row.length;

  let poolPos = 0;
  let result = "";

  for (let i = 0; i < base64WithDots.length; i++) {
    const ch = base64WithDots[i];

    if (ch === ".") {
      let digit;
      if (poolPos < ten.length) {
        digit = ten[poolPos];
        poolPos++;
      } else {
        digit = row[nextRowPos % row.length];
        nextRowPos++;
      }
      result += digit;
    } else {
      result += ch;
    }
  }

  return result;
}
