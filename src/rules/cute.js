function cute(str) {
  if (str.endsWith("==")) {
    return str.slice(0, -3);
  } else if (str.endsWith("=")) {
    return str.slice(0, -2);
  } else {
    return str.slice(0, -1);
  }
}

function cute84(str) {
  if (str.endsWith("==")) {
    return str.slice(0, -4);
  } else if (str.endsWith("=")) {
    return str.slice(0, -2);
  } else {
    return str.slice(0, -1);
  }
}
