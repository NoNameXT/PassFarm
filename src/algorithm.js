function runAlgorithm(ML, ftab) {



  let hexHash1 = sha3_256(ML);
  tures(hexHash1, ftab);

  let hashBytes1 = hexToBytes(hexHash1);
  let base64Hash1 = bytesToBase64(hashBytes1);
  let pointerResult1 = pointer(base64Hash1);
  let dofinResult1 = dofin(pointerResult1.result, ftab);


  let hexHash2 = sha3_256(dofinResult1);
  tures(hexHash2, ftab);

  let hashBytes2 = hexToBytes(hexHash2);
  let base64Hash2 = bytesToBase64(hashBytes2);
  let cuteResult2 = cute(base64Hash2);
  let flipResult2 = flip(cuteResult2);
  let pointerResult2 = pointer(flipResult2);
  let dofinResult2 = dofin(pointerResult2.result, ftab);


  let hexHash3 = sha3_256(dofinResult2);
  tures(hexHash3, ftab);

  let hashBytes3 = hexToBytes(hexHash3);
  let base64Hash3 = bytesToBase64(hashBytes3);
  let pointerResult3 = pointer(base64Hash3);
  let dofinResult3 = dofin(pointerResult3.result, ftab);


  let hexHash4 = sha3_512(dofinResult3);

  let hashBytes4 = hexToBytes(hexHash4);
  let base64Hash4 = bytesToBase64(hashBytes4);
  let cuteResult4 = cute(base64Hash4);
  let flipResult4 = flip(cuteResult4);
  let pointerResult4 = pointer(flipResult4);
  let dofinResult4 = dofin(pointerResult4.result, ftab);

  let hexHash5 = sha3_512(dofinResult4);


  let hashBytes5 = hexToBytes(hexHash5);
  let base64Hash5 = bytesToBase64(hashBytes5);


  let stage2 = megatab(base64Hash5, ftab);


  ftab.mtab = stage2.mtab;


  resop(ftab);


  jumper(ftab);
  dsmod(ftab);
  mlmod(ftab);
  twel(ftab.jtab.BaseLine, ftab);
  finalizer(ftab);
  rtab(ftab);
  ftab.mtab = null;
  

  return ftab.rtab;
}
