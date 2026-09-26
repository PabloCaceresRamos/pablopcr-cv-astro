/** Cuenta meses naturales trabajados, incluidos los meses de inicio y fin. */
export function calculateExperienceMonths(periods, now = new Date()) {
  const currentMonth = now.getFullYear() * 12 + now.getMonth();
  const workedMonths = new Set();

  const parseMonth = (value) => {
    const [month, year] = value.split("/").map(Number);
    return year * 12 + month - 1;
  };

  for (const period of periods) {
    const [start, end] = period.split(" - ");
    const startMonth = parseMonth(start);
    const endMonth = end.toLowerCase() === "actualidad"
      ? currentMonth
      : parseMonth(end);

    // Un mes compartido entre empleos solo cuenta una vez; no sumamos meses futuros.
    for (let month = startMonth; month <= Math.min(endMonth, currentMonth); month++) {
      workedMonths.add(month);
    }
  }

  return workedMonths.size;
}

export function formatExperienceMonths(totalMonths) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts = [];

  if (years > 0) parts.push(`${years} ${years === 1 ? "año" : "años"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "mes" : "meses"}`);

  return parts.join(" y ") || "0 meses";
}
