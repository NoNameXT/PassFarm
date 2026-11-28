function isLetter(ch) {
  return /[A-Za-z]/.test(ch);
}

function isDigit(ch) {
  return /[0-9]/.test(ch);
}

function pointer(base64String) {
  let output = "";
  let caseStreak = 0;
  let digitStreak = 0;
  let prevChar = null;

  for (let i = 0; i < base64String.length; i++) {
    const c = base64String[i];


    if (c === '/' || c === '+' || c === '=') {
      output += '.';
      caseStreak = 0;
      digitStreak = 0;
      prevChar = c;
      continue;
    }

    if (isLetter(c)) {
      digitStreak = 0;

      const prevIsLetter = prevChar !== null && isLetter(prevChar);
      const sameLetterIgnoreCase = prevIsLetter && prevChar.toLowerCase() === c.toLowerCase();

      if (sameLetterIgnoreCase) {
        output += '.' + c;
        caseStreak = 1;
      } else {

        const sameCaseAsPrev = prevIsLetter &&
          (c === c.toUpperCase()) === (prevChar === prevChar.toUpperCase());

        if (sameCaseAsPrev && caseStreak === 3) {
          output += '.' + c;
          caseStreak = 1;
        } else {
          output += c;
          caseStreak = sameCaseAsPrev ? caseStreak + 1 : 1;
        }
      }
      prevChar = c;
      continue;
    }

    if (isDigit(c)) {
      caseStreak = 0;

      const prevIsDigit = prevChar !== null && isDigit(prevChar);

      if (prevIsDigit && digitStreak === 4) {
        output += '.' + c;
        digitStreak = 1;
      } else {
        output += c;
        digitStreak = prevIsDigit ? digitStreak + 1 : 1;
      }
      prevChar = c;
      continue;
    }

    output += c;
    caseStreak = 0;
    digitStreak = 0;
    prevChar = c;
  }

  return {
    original: base64String,
    result: output
  };
}
