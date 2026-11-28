function flip(str) {
  const n = str.length;
  const firstLen = Math.ceil(n / 2);   
  const secondLen = Math.floor(n / 2); 

  const firstHalf = str.slice(0, firstLen);
  const secondHalf = str.slice(firstLen, firstLen + secondLen);

  return secondHalf + firstHalf;
}
