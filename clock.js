let is24Hour = true;

function updateClock() {
  let date = new Date();

  let hours = date.getHours();
  let minutes = date.getMinutes();
  let seconds = date.getSeconds();
  let ampm = "";

  if (!is24Hour) {
    if (hours >= 12) {
      ampm = "PM";
    } else {
      ampm = "AM";
    }
    hours = hours % 12;
    if (hours) {
      hours = hours;
    } else {
      hours = 12;
    }
  }

  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");

  document.getElementById("clock").textContent =
    hours + ":" + minutes + ":" + seconds + (is24Hour ? "" : ampm);
}

// proti sec e update hoy porbe
setInterval(updateClock, 1000);
// updateClock();

function toggle() {
  is24Hour = !is24Hour;
  updateClock();
}
