const deg = 6;

const hr = document.getElementById("hr");
const mn = document.getElementById("mn");
const sc = document.getElementById("sc");

// ANALOG CLOCK (FIXED setInterval)
setInterval(() => {
  let day = new Date();

  let hh = day.getHours() * 30;
  let mm = day.getMinutes() * deg;
  let ss = day.getSeconds() * deg;

  hr.style.transform = `rotateZ(${hh + mm / 12}deg)`;
  mn.style.transform = `rotateZ(${mm}deg)`;
  sc.style.transform = `rotateZ(${ss}deg)`;
}, 1000);

// DAY OF WEEK (FIXED spelling)
let dayRef = document.getElementById("day");

let dayofweek = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

let datetoday = new Date();
let daytoday = datetoday.getDay();

dayRef.innerHTML = `Today is <span>${dayofweek[daytoday]}</span>`;

// DIGITAL CLOCK CLASS
class DigitalClock {
  constructor(element) {
    this.element = element;
  }

  start() {
    this.update();

    setInterval(() => {
      this.update();
    }, 1000);
  }

  update() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let isAm = hours < 12;

    hours = hours % 12 || 12;

    const minuteFormatted = minutes.toString().padStart(2, "0");

    this.element.querySelector(".clock-time").textContent =
      `${hours}:${minuteFormatted}`;

    this.element.querySelector(".clock-ampm").textContent =
      isAm ? "AM" : "PM";
  }
}

// START CLOCK
const clockElement = document.querySelector(".clock2");

if (clockElement) {
  const clockObject = new DigitalClock(clockElement);
  clockObject.start();
}