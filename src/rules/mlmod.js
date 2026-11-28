function mlmod(ftab) {

  const FIRST_BATCH = 36;

  if (!ftab.mtab) {
    throw new Error("mlmod: ftab.mtab уже обнулён. Вызовите mlmod до строки ftab.mtab = null.");
  }
  if (!ftab.DSmod) {
    throw new Error("mlmod: ftab.DSmod не найден. Вызовите mlmod после dsmod.");
  }

  function pointerFromDigits(threeDigits) {
    const rowIndex = parseInt(threeDigits.slice(0, 2), 10);
    let position = parseInt(threeDigits[2], 10);
    if (position === 0) {
      position = 10;
    }
    return { rowIndex: rowIndex, startIdx: position - 1 };
  }

  function buildDigits(groupCount, pointer) {
    let rowIndex = pointer.rowIndex;
    let row = getNumatrixRow(rowIndex);
    let idx = pointer.startIdx;
    let digits = "";

    for (let g = 0; g < groupCount; g++) {
      if (idx >= row.length) {
        rowIndex = (rowIndex + 1) % NUMATRIX.length;
        row = getNumatrixRow(rowIndex);
        idx = 0;
      }
      digits += takeReserve(ftab, 5) + row[idx];
      idx++;
    }

    return digits;
  }

  const StrTU = ftab.mtab[ftab.jtab.TU];
  const StrTD = ftab.mtab[ftab.jtab.TD];
  const SumTUTD = camo64(StrTU, StrTD, "Var1");
  const HexTUTD = base64ToHex(SumTUTD);
  const Nine = collectDigits(HexTUTD, 0, 9).digits;

  if (Nine.length < 9) {
    throw new Error("mlmod: в HEX-строке найдено меньше 9 цифр (" + Nine.length + ").");
  }

  const Pointer1 = pointerFromDigits(Nine.slice(0, 3));
  const NewBytes36 = bgen(buildDigits(FIRST_BATCH, Pointer1));

  const MLrestCopy = Array.from(ftab.MLrest || []);
  const restLen = MLrestCopy.length;
  const cutCount = restLen === 0 ? 0 : Math.floor((restLen - 1) / 5);
  const addCount = Math.max(0, FIRST_BATCH - cutCount);

  const MLplus = MLrestCopy.concat(NewBytes36.slice(0, addCount));

  const Leftover = NewBytes36.slice(addCount);
  ftab.DSmod = Array.from(ftab.DSmod).concat(Leftover);

  const MLgo = xmod(MLplus);
  const Pointer2 = pointerFromDigits(Nine.slice(3, 6));

  const NewBytesML = bgen(buildDigits(MLgo.length, Pointer2));

  const XorResult = [];
  for (let i = 0; i < MLgo.length; i++) {
    XorResult.push(MLgo[i] ^ NewBytesML[i]);
  }

  const Lens = [];
  for (let i = 6; i < 9; i++) {
    const value = parseInt(Nine[i], 10);
    Lens.push(value === 0 ? 10 : value);
  }

  const total = XorResult.length;
  let consumed = 0;
  let step = 0;

  while (true) {
    const segLen = Lens[step % 3];
    const startPos = consumed % total;

    for (let j = 0; j < segLen; j++) {
      const a = (startPos + j) % total;
      const b = (startPos + segLen + j) % total;
      const tmp = XorResult[a];
      XorResult[a] = XorResult[b];
      XorResult[b] = tmp;
    }

    consumed += 2 * segLen;
    step++;

    if (step % 3 === 0 && consumed >= total) {
      break;
    }
  }

  ftab.MLmod = XorResult;

  return ftab.MLmod;
}
