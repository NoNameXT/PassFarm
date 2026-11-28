const RTAB_SYM_ALPHA = "+.-:=^/*?&><()[]{}@%$#_!";

const RTAB_Z85_ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ.-:+=^!/*?&<>()[]{}@%$#";

const RTAB_CUT6 = {
  1: [15, 15], 2: [14, 14], 3: [13, 13], 4: [12, 12], 5: [11, 11],
  6: [10, 10], 7: [9, 9], 8: [7, 8], 9: [5, 6], 10: [3, 4], 11: [1, 2]
};

const RTAB_CUT8 = {
  1: [14, 14], 2: [13, 13], 3: [12, 12], 4: [11, 11], 5: [10, 10],
  6: [9, 9], 7: [8, 8], 8: [7, 7], 9: [5, 6], 10: [3, 4], 11: [1, 2]
};

function rtab(ftab) {


  function reserveDigit10() {
    const d = takeReserve(ftab, 1);
    if (d === "") {
      throw new Error("rtab: Reserve пуст.");
    }
    const n = parseInt(d, 10);
    return n === 0 ? 10 : n;
  }


  function reserveDigit() {
    const d = takeReserve(ftab, 1);
    if (d === "") {
      throw new Error("rtab: Reserve пуст.");
    }
    return parseInt(d, 10);
  }


  function bytesToZ85(bytes) {
    if (bytes.length % 4 !== 0) {
      throw new Error("rtab: для Z85 длина байт должна быть кратна 4 (" + bytes.length + ").");
    }
    const divisors = [52200625, 614125, 7225, 85, 1];
    let out = "";
    for (let i = 0; i < bytes.length; i += 4) {
      const value = ((bytes[i] * 256 + bytes[i + 1]) * 256 + bytes[i + 2]) * 256 + bytes[i + 3];
      for (let k = 0; k < 5; k++) {
        out += RTAB_Z85_ALPHABET[Math.floor(value / divisors[k]) % 85];
      }
    }
    return out;
  }


  const FinRes = ftab.FinRes;
  if (!FinRes || FinRes.length === 0) {
    throw new Error("rtab: ftab.FinRes пуста или отсутствует.");
  }

  const finLen = FinRes.length;

  const hashHex = sha3_512(FinRes);
  const SPH = hexToBytes(hashHex.slice(0, 4));
  const SPS = collectDigitsFromEnd(hashHex, 3);
  if (SPS.length < 3) {
    throw new Error("rtab: в хеше найдено меньше 3 цифр с конца (" + SPS.length + ").");
  }


  const oBytes = finLen % 12;
  const shortage = oBytes === 0 ? 0 : 12 - oBytes;

  let RBase = FinRes.slice();

  if (shortage > 0) {

    const hemaBytes = hexToBytes(hesp(SPH[0], SPH[1], shortage * 2));

    const bgenBytes = bgen(takeReserve(ftab, shortage * 6));

    for (let i = 0; i < shortage; i++) {
      RBase.push(hemaBytes[i] ^ bgenBytes[i]);
    }
  }


  const RBase64 = bytesToBase64(RBase);
  const RBase85 = bytesToZ85(RBase);

  let cut6 = 0;
  let cut8 = 0;
  if (oBytes > 0) {
    const lastByte = RBase[RBase.length - 1];
    const variant = lastByte < 128 ? 0 : 1;
    cut6 = RTAB_CUT6[oBytes][variant];
    cut8 = RTAB_CUT8[oBytes][variant];
  }

  const RBase6 = RBase64.slice(0, RBase64.length - cut6);
  const RBase8 = RBase85.slice(0, RBase85.length - cut8);


  const xmodHex = bytesToHex(xmod(FinRes));
  let RH = "";
  for (let i = 0; i < xmodHex.length; i += 2) {
    RH += xmodHex[i + 1] + xmodHex[i];
  }


  const tenHex = sha3_512(RBase8);
  let TEN = "";
  for (let i = 0; i < tenHex.length && TEN.length < 10; i++) {
    if (isDigit(tenHex[i])) {
      TEN += tenHex[i];
    }
  }
  if (TEN.length === 0) {
    throw new Error("rtab: в хеше RBase8 не найдено ни одной цифры.");
  }

  const L8 = RBase8.length;
  let shuffled = RBase8;


  let markPos = 0;
  let markParticipations = 0;

  while (true) {
    let blockSize = reserveDigit10();
    if (blockSize > L8) {
      blockSize = L8;
    }

    const markInBlock = markPos < blockSize;

    shuffled = shuffled.slice(blockSize) + shuffled.slice(0, blockSize);

    if (markInBlock) {
      markPos = (L8 - blockSize) + markPos;
      markParticipations++;
    } else {
      markPos = markPos - blockSize;
    }


    if (markParticipations === 2) {
      break;
    }
  }


  const baseStep = Math.floor(L8 / 12);
  let R8 = "";
  let pos8 = 0;
  let tenIndex = 0;

  while (true) {
    const tenDigit = parseInt(TEN[tenIndex % TEN.length], 10);
    tenIndex++;
    const stepLen = baseStep + (tenDigit === 0 ? 10 : tenDigit);

    const remaining = L8 - pos8;
    if (stepLen > remaining) {
      R8 += shuffled.slice(pos8);
      break;
    }

    R8 += shuffled.slice(pos8, pos8 + stepLen) + takeReserve(ftab, 1);
    pos8 += stepLen;

    if (pos8 === L8) {
      break;
    }
  }


  const B6Raw = pointer(RBase6).result;
  const dofinFilled = dofin(B6Raw, ftab);

  const dotPositions = [];
  for (let i = 0; i < B6Raw.length; i++) {
    if (B6Raw[i] === ".") {
      dotPositions.push(i);
    }
  }

  const addDigits = dotPositions.length > 0 ? takeReserve(ftab, dotPositions.length) : "";

  let R6 = B6Raw.split("");
  for (let k = 0; k < dotPositions.length; k++) {
    const p = dotPositions[k];
    const dofinDigit = parseInt(dofinFilled[p], 10);
    const reserveDig = parseInt(addDigits[k], 10);
    R6[p] = String((dofinDigit + reserveDig) % 10);
  }
  R6 = R6.join("");

  let symRow = parseInt(SPS.slice(0, 2), 10);
  let symPos = SPS[2] === "0" ? 9 : parseInt(SPS[2], 10) - 1;


  function nextSymatrixChar() {
    const rowStr = SYMATRIX[symRow];
    const ch = rowStr[symPos];
    symPos++;
    if (symPos >= rowStr.length) {
      symPos = 0;
      symRow = (symRow + 1) % SYMATRIX.length;
    }
    return ch;
  }

  const stage1 = [];
  for (let i = 0; i < B6Raw.length; i++) {
    const ch = B6Raw[i];
    if (ch === ".") {
      const sym = nextSymatrixChar();
      const shift = reserveDigit10();
      const idx = RTAB_SYM_ALPHA.indexOf(sym);
      if (idx < 0) {
        throw new Error("rtab: символ '" + sym + "' из symatrix отсутствует в алфавите спецсимволов.");
      }
      stage1.push(RTAB_SYM_ALPHA[(idx + shift) % RTAB_SYM_ALPHA.length]);
    } else {
      stage1.push(ch);
    }
  }


  const insertCount = Math.floor(RBase85.length / 12);
  const stage2Digits = [];
  if (insertCount > 0) {
    const raw = takeReserve(ftab, insertCount);
    for (let i = 0; i < raw.length; i++) {
      const n = parseInt(raw[i], 10);
      stage2Digits.push(n === 0 ? 10 : n);
    }
  }

  let RX = "";
  if (stage2Digits.length === 0) {
    RX = stage1.join("");
  } else {
    const total = stage1.length;
    let consumed = 0;
    let digitIdx = 0;
    const out = [];

    while (consumed < total) {
      const d = stage2Digits[digitIdx % stage2Digits.length];
      digitIdx++;

      if (d > total - consumed) {
        break;
      }

      for (let i = 0; i < d; i++) {
        out.push(stage1[consumed + i]);
      }
      out.push(nextSymatrixChar());
      consumed += d;
    }

    for (let i = consumed; i < total; i++) {
      out.push(stage1[i]);
    }
    RX = out.join("");
  }


  ftab.rtab = {
    RH: RH,
    R8: R8,
    R6: R6,
    RX: RX,
    len: {
      RH: RH.length,
      R8: R8.length,
      R6: R6.length,
      RX: RX.length
    }
  };

  return ftab.rtab;
}
