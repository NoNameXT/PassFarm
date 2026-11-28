function dsmod(ftab) {


  const b = ftab.DS;
  const product = b[0] * b[1] * b[2] * b[3];
  const sum = b[0] + b[1] + b[2] + b[3];
  const total = product + sum;
  const DSgo = String(total % 1000).padStart(3, "0");


  const rowIndex = parseInt(DSgo.slice(0, 2), 10);
  let position = parseInt(DSgo[2], 10);
  if (position === 0) {
    position = 10;
  }
  const row = getNumatrixRow(rowIndex);
  const startIdx = position - 1; // в 0-based индекс


  let digits = "";
  for (let i = 0; i < 12; i++) {
    digits += takeReserve(ftab, 5) + row[startIdx + i];
  }


  const newBytes = bgen(digits);
  for (let i = 0; i < newBytes.length; i++) {
    ftab.DS.push(newBytes[i]);
  }

  ftab.DSmod = xmod(ftab.DS);

  return ftab.DSmod;
}
