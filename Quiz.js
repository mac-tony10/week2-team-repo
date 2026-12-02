const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function getMonthName(month) {
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return "Invalid Month";
  }

  return MONTHS[month - 1];
}

module.exports = getMonthName;