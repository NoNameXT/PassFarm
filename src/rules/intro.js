function intro(rawML) {

  const cleanML = rawML.replace(/\s/g, '');


  const ML = cleanML.slice(0, 40);


  let MLrest = null;
  if (cleanML.length > 40) {
    const restString = cleanML.slice(40);

    MLrest = stringToUtf8Bytes(restString);
  }

  return {
    cleanML: cleanML,
    ML: ML,
    MLrest: MLrest
  };
}
