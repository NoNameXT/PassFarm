
const XMOD_ROUNDS = 3;

function zoneOf(value) {
  return Math.floor(value / 16) + 1; // 1..16
}

const PERMUTATION_VARIANTS = [
  "78345612", // V01
  "12563478", // V02
  "21354687", // V03
  "13245768", // V04
  "57618324", // V05
  "45687123", // V06
  "56718234", // V07
  "53781264", // V08
  "76581432", // V09
  "21436587", // V10
  "65872143", // V11
  "14325876", // V12
  "45362718", // V13
  "54637281", // V14
  "31427586", // V15
  "68572413"  // V16
];


function permuteByte(byte, variant) {
  const order = PERMUTATION_VARIANTS[variant - 1];

  const bits = new Array(8);
  for (let i = 0; i < 8; i++) {
    bits[i] = (byte >> (7 - i)) & 1;
  }

  const newBits = new Array(8);
  for (let k = 0; k < 8; k++) {
    const sourcePos = parseInt(order[k], 10) - 1; // 0-based
    newBits[k] = bits[sourcePos];
  }

  let result = 0;
  for (let i = 0; i < 8; i++) {
    result = (result << 1) | newBits[i];
  }
  return result;
}

function step1(bytesIn) {
  const n = bytesIn.length;
  const result = bytesIn.slice();

  for (let idx = n - 1; idx >= 1; idx--) {
    const variant = zoneOf(result[idx]);
    result[idx - 1] = permuteByte(result[idx - 1], variant);
  }

  const closingVariant = zoneOf(result[0]);
  result[n - 1] = permuteByte(result[n - 1], closingVariant);

  return result;
}

function bytesToBits(bytes) {
  const bits = [];
  for (let i = 0; i < bytes.length; i++) {
    for (let b = 7; b >= 0; b--) {
      bits.push((bytes[i] >> b) & 1);
    }
  }
  return bits;
}

function bitsToBytes(bits) {
  const bytes = [];
  for (let i = 0; i < bits.length; i += 8) {
    let value = 0;
    for (let b = 0; b < 8; b++) {
      value = (value << 1) | bits[i + b];
    }
    bytes.push(value);
  }
  return bytes;
}

function rotateBitsForward(bits, shift) {
  const n = bits.length;
  const result = new Array(n);
  for (let i = 0; i < n; i++) {
    const newPos = (i + shift) % n;
    result[newPos] = bits[i];
  }
  return result;
}

function step2(step1Bytes, rawBytesForShiftCalc) {

  let sum = 0;
  for (let i = 0; i < 4; i++) {
    sum = (sum + rawBytesForShiftCalc[i]) % 256;
  }
  const shift = zoneOf(sum); // 1..16

  const bits = bytesToBits(step1Bytes);
  const rotatedBits = rotateBitsForward(bits, shift);
  return bitsToBytes(rotatedBits);
}

function step3(rawBytes, shiftedBytes) {
  const n = rawBytes.length;
  const result = new Array(n);
  for (let i = 0; i < n; i++) {
    if (i % 2 === 0) {
      result[i] = rawBytes[i] ^ shiftedBytes[i];
    } else {
      result[i] = (rawBytes[i] + shiftedBytes[i]) % 256;
    }
  }
  return result;
}

function xmodRound(bytesIn) {
  if (bytesIn.length < 4) {
    throw new Error("xmod: входной массив должен содержать минимум 4 байта.");
  }

  const afterStep1 = step1(bytesIn);
  const afterStep2 = step2(afterStep1, bytesIn);
  const afterStep3 = step3(bytesIn, afterStep2);

  return afterStep3;
}

function xmod(bytesIn) {
  let current = bytesIn.slice();

  for (let round = 0; round < XMOD_ROUNDS; round++) {
    current = xmodRound(current);
  }

  return current;
}
