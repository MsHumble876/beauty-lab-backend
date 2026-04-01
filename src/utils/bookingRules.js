const { toMinutes } = require("./time");

// Opening hours
const OPEN_MIN = 8 * 60;   // 08:00
const CLOSE_MIN = 20 * 60; // 20:00

function computeOutsideHoursFee(timeHHMM) {
  const t = toMinutes(timeHHMM);
  return t < OPEN_MIN || t > CLOSE_MIN ? 2000 : 0;
}

// must be at least 24hrs ahead of now
function isAtLeast24HoursAhead(dateYYYYMMDD, timeHHMM) {
  const dt = new Date(`${dateYYYYMMDD}T${timeHHMM}:00`);
  if (Number.isNaN(dt.getTime())) return false;

  const now = new Date();
  const diffMs = dt.getTime() - now.getTime();
  return diffMs >= 24 * 60 * 60 * 1000;
}

module.exports = {
  computeOutsideHoursFee,
  isAtLeast24HoursAhead,
  OPEN_MIN,
  CLOSE_MIN,
};
