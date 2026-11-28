const BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function charToIndex64(ch) {
  return BASE64_ALPHABET.indexOf(ch);
}

function indexToChar64(index) {
  return BASE64_ALPHABET[index];
}

function camo64(str1, str2, mode) {
  const len1 = str1.length;
  const len2 = str2.length;

  let resultLength;

  if (mode === "Var1") {

    resultLength = Math.min(len1, len2);
  } else if (mode === "Var2") {
    
    resultLength = Math.max(len1, len2);
  } else if (mode === "Var3") {
    
    const shortLen = Math.min(len1, len2);
    resultLength = Math.ceil(shortLen / 4) * 4;
  } else {
    throw new Error("camo64: неизвестный режим '" + mode + "'. Используй 'Var1', 'Var2' или 'Var3'.");
  }

  let result = "";

  for (let i = 0; i < resultLength; i++) {
    
    const ch1 = str1[i % len1];
    const ch2 = str2[i % len2];

    const sum = (charToIndex64(ch1) + charToIndex64(ch2)) % 64;
    result += indexToChar64(sum);
  }

  return result;
}
