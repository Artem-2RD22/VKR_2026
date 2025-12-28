// Вспомогательные функции форматирования и генерации данных
export function isoNow() {
  return new Date().toISOString();
}

export function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  return `${dd}.${mm}.${yy} ${hh}:${mi}`;
}

export function statusPillClass(status) {
  if (status === "Новая") return "pill new";
  if (status === "В работе") return "pill work";
  if (status === "Ожидает") return "pill wait";
  return "pill closed";
}

export function nextTicketId(tickets) {
  const nums = tickets
    .map((t) => String(t.id || ""))
    .filter((id) => id.startsWith("T-"))
    .map((id) => parseInt(id.replace("T-", ""), 10))
    .filter((n) => Number.isFinite(n));
  const max = nums.length ? Math.max(...nums) : 1000;
  return `T-${max + 1}`;
}
