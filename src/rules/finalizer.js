function finalizer(ftab) {

  function xorCircle(Data, Key) {
    if (Data.length === 0 || Key.length === 0) {
      throw new Error("finalizer: пустая строка байт в XOR-сложении (данные: " + Data.length + ", ключ: " + Key.length + ").");
    }
    const Result = Data.slice();
    const steps = Math.max(Data.length, Key.length);
    for (let k = 0; k < steps; k++) {
      Result[k % Data.length] ^= Key[k % Key.length];
    }
    return Result;
  }


  const Basement = b2b(ftab.jtab.BaseLine);


  const BasementML = xorCircle(Basement, ftab.MLmod);


  const TWelBytes = b2b(ftab.TWel);
  const ReserveBytes = bgen(takeReserve(ftab, 54));
  const B18 = TWelBytes.concat(ReserveBytes);

  if (B18.length !== 18) {
    throw new Error("finalizer: B18 должна быть из 18 байт, получено " + B18.length + ".");
  }


  const Points = [];
  for (let i = 0; i < 9; i++) {
    Points.push([B18[2 * i], B18[2 * i + 1]]);
  }


  const bytesPerPoint = Math.floor(BasementML.length / 9) + 1;
  let Hexy = "";
  for (let i = 0; i < 9; i++) {
    Hexy += hesp(Points[i][0], Points[i][1], bytesPerPoint * 2);
  }


  const HexyBytes = hexToBytes(Hexy);

  if (HexyBytes.length < BasementML.length) {
    throw new Error("finalizer: Hexy короче BasementML (" + HexyBytes.length + " < " + BasementML.length + ").");
  }

  const BasementX = BasementML.map(function (byteValue, i) {
    return byteValue ^ HexyBytes[i];
  });


  const FinRes = xorCircle(BasementX, ftab.DSmod);

  if (FinRes.length !== Basement.length) {
    throw new Error("finalizer: длина FinRes (" + FinRes.length + ") не равна длине Basement (" + Basement.length + ").");
  }

  ftab.FinRes = FinRes;

  return ftab.FinRes;
}
