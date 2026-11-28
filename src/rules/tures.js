function isDigit(ch) {
  return /[0-9]/.test(ch);
}

function collectDigits(hexString, startIndex, count) {
  let digits = "";
  let positions = [];

  for (let i = startIndex; i < hexString.length; i++) {
    const ch = hexString[i];
    if (isDigit(ch)) {
      digits += ch;
      positions.push(i);
    }
    if (digits.length === count) {
      break;
    }
  }

  return { digits, positions };
}

function collectDigitsFromEnd(hexString, count) {
  let digits = "";

  for (let i = hexString.length - 1; i >= 0; i--) {
    const ch = hexString[i];
    if (isDigit(ch)) {
      digits = ch + digits;
    }
    if (digits.length === count) {
      break;
    }
  }

  return digits;
}

function tures(hexString, ftab) {
  let foundDigits = "";

  for (let i = 0; i < hexString.length; i++) {
    const ch = hexString[i];

    if (isDigit(ch)) {
      foundDigits += ch;
    }

    if (foundDigits.length === 8) {
      break;
    }
  }

  if (foundDigits.length < 8) {
    console.warn("tures: в хеш-строке найдено меньше 8 цифр (" + foundDigits.length + "). Проверь входные данные.");
  }

  appendReserve(ftab, foundDigits);

  return foundDigits;
}

function f99(hexString, ftab) {
  const nine = collectDigits(hexString, 0, 9);

  if (nine.digits.length < 9) {
    console.warn("f99: в хеш-строке найдено меньше 9 цифр (" + nine.digits.length + "). Проверь входные данные.");
  }

  if (nine.digits.includes("9")) {
    const firstTwo = nine.digits.slice(0, 2);
    appendReserve(ftab, firstTwo);
    return firstTwo;
  }

  return null;
}

function f33(hexString, ftab) {
  const triple = collectDigits(hexString, 0, 3);

  if (triple.digits.length < 3) {
    console.warn("f33: в хеш-строке найдено меньше 3 цифр (" + triple.digits.length + "). Проверь входные данные.");
  }

  if (triple.digits.includes("3")) {
    const lastTwo = collectDigitsFromEnd(hexString, 2);

    if (lastTwo.length < 2) {
      console.warn("f33: в хеш-строке найдено меньше 2 цифр с конца (" + lastTwo.length + "). Проверь входные данные.");
    }

    appendReserve(ftab, lastTwo);
    return lastTwo;
  }

  return null;
}
