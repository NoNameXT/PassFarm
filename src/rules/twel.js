function twel(base64Str, ftab) {


  const CONSONANT_TABLE = {
    B: 1, C: 2, D: 3, F: 4, G: 5, H: 6, J: 7,
    K: 1, L: 2, M: 3, N: 4, P: 5, Q: 6, R: 7,
    S: 1, T: 2, V: 3, W: 4, X: 5, Y: 6, Z: 7
  };


  const Digits8 = [];
  for (let i = 0; i < base64Str.length && Digits8.length < 8; i++) {
    const value = CONSONANT_TABLE[base64Str[i].toUpperCase()];
    if (value !== undefined) {
      Digits8.push(value);
    }
  }

  if (Digits8.length < 8) {
    throw new Error("twel: в строке найдено меньше 8 согласных (" + Digits8.length + ").");
  }


  const Sectors = [];
  let pos = 0;
  for (let i = 0; i < 8; i++) {
    Sectors.push(base64Str.slice(pos, pos + Digits8[i]));
    pos += Digits8[i];
  }
  let Sector9 = base64Str.slice(pos);


  Sector9 = cute(Sector9);

  let result = "";
  for (let i = 0; i < 8; i++) {
    result += Sectors[i][Sectors[i].length - 1];
  }
  result += Sector9.slice(0, 2) + Sector9.slice(-2);

  ftab.TWel = result;

  return ftab.TWel;
}
