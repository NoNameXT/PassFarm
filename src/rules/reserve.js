function appendReserve(ftab, digits) {
  if (ftab.Reserve === undefined || ftab.Reserve === null) {
    ftab.Reserve = "";
  }
  ftab.Reserve += digits;
}

function takeReserve(ftab, count) {
  if (ftab.Reserve === undefined || ftab.Reserve === null) {
    ftab.Reserve = "";
  }
  if (ftab.ReserveCursor === undefined || ftab.ReserveCursor === null) {
    ftab.ReserveCursor = 0;
  }

  const total = ftab.Reserve.length;

  if (total === 0) {

    return "";
  }

  let pos = ftab.ReserveCursor;
  let remaining = count;
  let result = "";

  while (remaining > 0) {

    const currentTotal = ftab.Reserve.length;

    if (pos >= currentTotal) {

      pos = 0;
    }

    const availableToEnd = ftab.Reserve.length - pos;
    const takeNow = Math.min(availableToEnd, remaining);

    result += ftab.Reserve.substr(pos, takeNow);

    pos += takeNow;
    remaining -= takeNow;
  }

  ftab.ReserveCursor = pos;

  return result;
}
