// Returns { label, color, isOverdue } for a given dueDate (ISO string or null)
export function getDueDateInfo(dueDate) {
  if (!dueDate) return null;

  const now = new Date();
  const due = new Date(dueDate);

  // Compare at day granularity (ignore time of day)
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfDue = new Date(due.getFullYear(), due.getMonth(), due.getDate());

  const msPerDay = 1000 * 60 * 60 * 24;
  const daysUntil = Math.round((startOfDue - startOfToday) / msPerDay);

  let color;
  if (daysUntil < 0 || daysUntil === 0) {
    color = "red"; // overdue or due today
  } else if (daysUntil <= 3) {
    color = "yellow"; // 1-3 days
  } else {
    color = "green"; // > 3 days
  }

  return {
    daysUntil,
    isOverdue: daysUntil <= 0, // today or past, per your spec
    color,
    label: due.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    }),
  };
}