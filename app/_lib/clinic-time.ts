export const clinicTimeZone = "Asia/Kolkata";
export const localTime = (date: Date) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: clinicTimeZone,
    hour: "numeric",
    minute: "numeric",
    weekday: "short",
    hourCycle: "h23",
  }).formatToParts(date);
  const part = (name: string) => parts.find((p) => p.type === name)?.value;
  return {
    sunday: part("weekday") === "Sun",
    time: Number(part("hour")) + Number(part("minute")) / 60,
  };
};
