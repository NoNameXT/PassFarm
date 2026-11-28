function halveReduce(str) {
  let s = str;

  if (s.length % 2 !== 0) {
    s = s.slice(0, -1);
  }

  const mid = s.length / 2;
  const half1 = s.slice(0, mid);
  const half2 = s.slice(mid);

  let result = "";
  for (let i = 0; i < mid; i++) {
    const sum = Number(half1[i]) + Number(half2[i]);
    result += (sum % 10).toString();
  }

  return result;
}

function pairReduce(str) {
  let s = str;

  if (s.length % 2 !== 0) {
    s = s.slice(0, -1);
  }

  let result = "";
  for (let i = 0; i < s.length; i += 2) {
    const sum = Number(s[i]) + Number(s[i + 1]);
    result += (sum % 10).toString();
  }

  return result;
}

function resop(ftab) {
  if (ftab.Reserve === undefined || ftab.Reserve === null || ftab.Reserve.length === 0) {
    console.warn("resop: ftab.Reserve is empty at call time. Check the call order.");
    return "";
  }


  let round1 = halveReduce(ftab.Reserve);


  let round2 = pairReduce(round1);

  ftab.Reserve = round2;
  ftab.ReserveCursor = 0;
     
  return ftab.Reserve;
}
