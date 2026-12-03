/** True from 1 December to 6 January, checked in the visitor's browser. */
export function isChristmasSeason(d = new Date()) {
  return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
}
