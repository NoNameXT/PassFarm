importScripts(
  'matrix/sha3.min.js',
  'rules/convert.js',
  'rules/intro.js',
  'matrix/numatrix.js',
  'matrix/hematrix.js',
  'matrix/symatrix.js',
  'rules/hesp.js',
  'rules/b2b.js',
  'rules/cute.js',
  'rules/flip.js',
  'rules/tures.js',
  'rules/reserve.js',
  'rules/pointer.js',
  'rules/dofin.js',
  'rules/camo64.js',
  'rules/megatab.js',
  'rules/variator.js',
  'rules/mtab1.js',
  'rules/mtab2.js',
  'rules/mtab3.js',
  'rules/mtab4.js',
  'rules/fxx.js',
  'rules/mtab5.js',
  'rules/resop.js',
  'rules/jumper.js',
  'rules/bgen.js',
  'rules/xmod.js',
  'rules/dsmod.js',
  'rules/mlmod.js',
  'rules/twel.js',
  'rules/finalizer.js',
  'rules/rtab.js',
  'algorithm.js'
);

self.onmessage = function (e) {
  const { ML, ftab } = e.data;

  try {
    const result = runAlgorithm(ML, ftab);

    postMessage({ type: 'progress', percent: 100 });

    postMessage({ type: 'done', result: result });

  } catch (err) {
    postMessage({ type: 'error', message: err.message });
  }
};
