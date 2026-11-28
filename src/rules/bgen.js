function bgen(digits) {
  if (typeof digits !== "string" || !/^[0-9]*$/.test(digits)) {
    throw new Error("bgen: на входе ожидается строка из одних цифр.");
  }
  if (digits.length % 6 !== 0) {
    throw new Error("bgen: длина входа (" + digits.length + ") должна быть кратна 6.");
  }

  const bytes = [];
  for (let i = 0; i < digits.length; i += 6) {
    let group = digits.slice(i, i + 6);
    if (group === "000000") {
      group = "1000000";
    }
    bytes.push(parseInt(group, 10) % 256);
  }
  return bytes;
}
