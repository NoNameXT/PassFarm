function cellName(index) {
  return "c" + String(index).padStart(6, "0");
}

function megatab(inputBase64, ftab) {
  const mtab = {};

  let current = inputBase64;

  current = mtab1(current, ftab, mtab);
  current = mtab2(current, ftab, mtab);
  current = mtab3(current, ftab, mtab);
  current = mtab4(current, ftab, mtab);
  current = mtab5(current, ftab, mtab);
  
  return { mtab, result: current };
}

function reportMegatabProgress(cellNum) {
  if (typeof importScripts === 'function' && cellNum % 10000 === 0) {
    postMessage({
      type: 'progress',
      percent: Math.round((cellNum / 1000000) * 100)
    });
  }
}
