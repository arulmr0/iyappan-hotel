// Shows whether the restaurant is open now and highlights the current time slot.
// Times are read in India Standard Time, where the restaurant is, so visitors
// elsewhere still see the restaurant's local status.
const OPEN_HOUR = 5.5;   // 5:30 AM
const CLOSE_HOUR = 20;   // 8:00 PM

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23"
});

function currentHour() {
  const parts = clock.formatToParts(new Date());
  const hour = Number(parts.find(part => part.type === "hour").value);
  const minute = Number(parts.find(part => part.type === "minute").value);
  return hour + minute / 60;
}

const openStatus = document.querySelector(".status-open");
const closedStatus = document.querySelector(".status-closed");
const marker = document.querySelector(".day-marker");
const slots = [...document.querySelectorAll(".timeline .slot")];

function update() {
  const now = currentHour();
  const isOpen = now >= OPEN_HOUR && now < CLOSE_HOUR;

  openStatus.hidden = !isOpen;
  closedStatus.hidden = isOpen;
  marker.hidden = !isOpen;

  if (isOpen) {
    const progress = (now - OPEN_HOUR) / (CLOSE_HOUR - OPEN_HOUR);
    marker.style.left = `${(progress * 100).toFixed(1)}%`;
  }

  for (const slot of slots) {
    const start = Number(slot.dataset.start);
    const end = Number(slot.dataset.end);
    slot.classList.toggle("is-now", isOpen && now >= start && now < end);
  }
}

update();
setInterval(update, 60 * 1000);
