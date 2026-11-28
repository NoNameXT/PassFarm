const jumper = (function () {

  const TOTAL_CELLS = 1000000;
  const NUMATRIX_LINES = 100;
  const NUMATRIX_LINE_LEN = 40;

  function cellName(index) {
    return "c" + String(index).padStart(6, "0");
  }

  function cellIndex(name) {
    return parseInt(name.slice(1), 10);
  }


  function wrapIndex(index, max) {
    return ((index % max) + max) % max;
  }

  function findDigitsScanningDown(mtab, startIndex, count) {
    const digits = [];
    let index = startIndex;

    while (digits.length < count) {
      const name = cellName(index);
      const str = mtab[name];
      if (str) {
        for (let i = 0; i < str.length && digits.length < count; i++) {
          const ch = str[i];
          if (ch >= "0" && ch <= "9") {
            digits.push(parseInt(ch, 10));
          }
        }
      }
      index = wrapIndex(index - 1, TOTAL_CELLS);
    }

    return digits;
  }


  function computeMRL(LC1, ftab) {
    const effectiveLC1 = LC1 === 0 ? 10 : LC1;
    const mlRest = ftab.MLrest;

    if (mlRest === undefined || mlRest === null || mlRest.length === 0) {
      return 77 + effectiveLC1;
    }
    return 77 + effectiveLC1 + mlRest.length;
  }

  function buildNmass(lineNum, charPos, length) {
    const nmass = [];
    let line = lineNum;
    let pos = charPos;

    while (nmass.length < length) {
      const rowStr = NUMATRIX[line];
      while (pos < NUMATRIX_LINE_LEN && nmass.length < length) {
        nmass.push(parseInt(rowStr[pos], 10));
        pos++;
      }

      line = wrapIndex(line + 1, NUMATRIX_LINES);
      pos = 0;
    }

    return nmass;
  }


  function computeNuX(nmass, ftab) {
    const reserveDigitsStr = takeReserve(ftab, nmass.length);
    const nuX = [];
    for (let i = 0; i < nmass.length; i++) {
      const rd = parseInt(reserveDigitsStr[i], 10);
      nuX.push((nmass[i] + rd) % 10);
    }
    return nuX;
  }

  const JUMP_TABLE = {
    0: { stream: "TU", len: 2 },
    1: { stream: "TU", len: 3 },
    2: { stream: "TU", len: 3 },
    3: { stream: "TU", len: 4 },
    4: { stream: "TU", len: 4 },
    5: { stream: "TD", len: 2 },
    6: { stream: "TD", len: 3 },
    7: { stream: "TD", len: 3 },
    8: { stream: "TD", len: 4 },
    9: { stream: "TD", len: 4 }
  };

  function parseJumpLength(digitsStr) {
    const asNumber = parseInt(digitsStr, 10);
    if (asNumber !== 0) {
      return asNumber;
    }
    return parseInt("1" + digitsStr, 10);
  }

  function performJumps(jtab, mtab, ftab, nuX) {
    for (let i = 0; i < nuX.length; i++) {
      const digit = nuX[i];
      const rule = JUMP_TABLE[digit];

      const reserveDigits = takeReserve(ftab, rule.len);
      const jumpLen = parseJumpLength(reserveDigits);

      let currentIndex;
      let newIndex;

      if (rule.stream === "TU") {
        currentIndex = cellIndex(jtab.TU);
        newIndex = wrapIndex(currentIndex + jumpLen, TOTAL_CELLS);
        jtab.TU = cellName(newIndex);
      } else {
        currentIndex = cellIndex(jtab.TD);
        newIndex = wrapIndex(currentIndex - jumpLen, TOTAL_CELLS);
        jtab.TD = cellName(newIndex);
      }

      const landedCell = cellName(newIndex);
      jtab.CNumReg[landedCell] = (jtab.CNumReg[landedCell] || 0) + 1;
    }
  }

  function buildBaseLine(jtab, mtab) {
    let baseLine = "";

    for (const cell in jtab.CNumReg) {
      const visits = jtab.CNumReg[cell];
      const str = mtab[cell] || "";
      baseLine += str.slice(0, visits);
    }
    return baseLine;
  }


  function jumper(ftab) {
    const mtab = ftab.mtab;
    const jtab = {};
    ftab.jtab = jtab;

    const LC = findDigitsScanningDown(mtab, TOTAL_CELLS - 1, 4);
    const LC1 = LC[0];
    const LC2 = LC[1];
    const LC3 = LC[2];
    const LC4raw = LC[3];


    jtab.MRL = computeMRL(LC1, ftab);


    jtab.TU = cellName(0);
    jtab.TD = cellName(TOTAL_CELLS - 1);


    jtab.CNumReg = {};

    const lineNum = LC2 * 10 + LC3;
    const LC4 = LC4raw === 0 ? 10 : LC4raw;
    const charPos = LC4 - 1;

    const nmass = buildNmass(wrapIndex(lineNum, NUMATRIX_LINES), charPos, jtab.MRL);
    jtab.NuX = computeNuX(nmass, ftab);

    performJumps(jtab, mtab, ftab, jtab.NuX);

    jtab.BaseLine = buildBaseLine(jtab, mtab);

    return jtab.BaseLine;
  }

  return jumper;

})();
