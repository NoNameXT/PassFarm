
const VARIATOR_MODES = {
  "V-2": [
    { max: 49 }, { max: 99 }
  ],
  "V-3": [
    { max: 33 }, { max: 66 }, { max: 99 }
  ],
  "V-4": [
    { max: 24 }, { max: 49 }, { max: 74 }, { max: 99 }
  ],
  "V-5": [
    { max: 19 }, { max: 39 }, { max: 59 }, { max: 79 }, { max: 99 }
  ],
  "V-6": [
    { max: 16 }, { max: 32 }, { max: 48 }, { max: 65 }, { max: 82 }, { max: 99 }
  ],
  "V-7": [
    { max: 14 }, { max: 28 }, { max: 42 }, { max: 56 }, { max: 70 }, { max: 84 }, { max: 99 }
  ],
  "V-8": [
    { max: 12 }, { max: 24 }, { max: 36 }, { max: 48 }, { max: 60 }, { max: 72 }, { max: 85 }, { max: 99 }
  ],
  "V-9": [
    { max: 10 }, { max: 21 }, { max: 32 }, { max: 43 }, { max: 54 }, { max: 65 }, { max: 76 }, { max: 87 }, { max: 99 }
  ]
};


function getRegion(number, mode) {
  const regions = VARIATOR_MODES[mode];

  if (!regions) {
    throw new Error("variator: неизвестный режим \"" + mode + "\"");
  }

  for (let i = 0; i < regions.length; i++) {
    if (number <= regions[i].max) {
      return i;
    }
  }

  return regions.length - 1;
}

function variator(fourDigits, mode) {
  if (typeof fourDigits !== "string" || fourDigits.length !== 4) {
    throw new Error("variator: ожидается строка из 4 цифр, получено: \"" + fourDigits + "\"");
  }

  const firstPair = parseInt(fourDigits.slice(0, 2), 10);
  const secondPair = parseInt(fourDigits.slice(2, 4), 10);

  const firstRegion = getRegion(firstPair, mode);
  const secondRegion = getRegion(secondPair, mode);

  return String(firstRegion) + String(secondRegion);
}
