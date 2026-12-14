// Meeting request: builds the next working days and the free times (Lisbon),
// shows each time in the visitor's own time zone, and fills the hidden fields
// that FormSubmit sends by email.
(function () {
  var form = document.getElementById("meetingForm");
  if (!form) return;

  var TZ = "Europe/Lisbon";
  var DAYS_SHOWN = 10;
  var OPEN = 9 * 60; // 09:00
  var CLOSE = 18 * 60; // 18:00
  var LUNCH = [13 * 60, 14 * 60]; // no meetings 13:00-14:00
  var STEP = 30;
  // Portuguese national holidays that fall on a fixed date (MM-DD)
  var HOLIDAYS = ["01-01", "04-25", "05-01", "06-10", "08-15", "10-05", "11-01", "12-01", "12-08", "12-25"];

  var visitorTZ = Intl.DateTimeFormat().resolvedOptions().timeZone || TZ;
  var dayStrip = document.getElementById("dayStrip");
  var slotGrid = document.getElementById("slotGrid");
  var zoneNote = document.getElementById("zoneNote");
  var summary = document.getElementById("meetingSummary");
  var localField = document.getElementById("mt-local");
  var zoneField = document.getElementById("mt-zone");

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }
  function hhmm(mins) {
    return pad(Math.floor(mins / 60)) + ":" + pad(mins % 60);
  }

  // Date parts of an instant as seen in a given time zone
  function partsIn(tz, date) {
    var out = {};
    new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .forEach(function (p) {
        out[p.type] = p.value;
      });
    return out;
  }

  // The instant at which Lisbon's wall clock shows y-m-d h:min
  function lisbonInstant(y, m, d, mins) {
    var guess = Date.UTC(y, m - 1, d, Math.floor(mins / 60), mins % 60);
    var p = partsIn(TZ, new Date(guess));
    var seen = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
    return new Date(guess - (seen - guess));
  }

  function visitorTime(instant) {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: visitorTZ,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(instant);
  }
  function visitorDayKey(instant) {
    var p = partsIn(visitorTZ, instant);
    return p.year + p.month + p.day;
  }
  function visitorDayLabel(instant) {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: visitorTZ,
      weekday: "short",
      day: "numeric",
      month: "short",
    }).format(instant);
  }

  // Next working days in Lisbon, starting tomorrow
  function workingDays() {
    var today = partsIn(TZ, new Date());
    var cursor = new Date(Date.UTC(+today.year, +today.month - 1, +today.day));
    var days = [];
    while (days.length < DAYS_SHOWN) {
      cursor.setUTCDate(cursor.getUTCDate() + 1);
      var wd = cursor.getUTCDay();
      var key = pad(cursor.getUTCMonth() + 1) + "-" + pad(cursor.getUTCDate());
      if (wd === 0 || wd === 6 || HOLIDAYS.indexOf(key) !== -1) continue;
      days.push({
        y: cursor.getUTCFullYear(),
        m: cursor.getUTCMonth() + 1,
        d: cursor.getUTCDate(),
        weekday: cursor.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" }),
        month: cursor.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" }),
      });
    }
    return days;
  }

  function duration() {
    var checked = form.querySelector('input[name="Duration"]:checked');
    return checked ? +checked.getAttribute("data-min") : 30;
  }
  function selectedDay() {
    var checked = form.querySelector('input[name="Day"]:checked');
    return checked ? days[+checked.getAttribute("data-i")] : null;
  }

  var days = workingDays();

  // Is the visitor's clock different from Lisbon's? (checked on the first day)
  var sample = lisbonInstant(days[0].y, days[0].m, days[0].d, 12 * 60);
  var sameClock = visitorTime(sample) === "12:00";
  if (!sameClock) {
    zoneNote.hidden = false;
    zoneNote.textContent = "Underneath each time: your time (" + visitorTZ.replace(/_/g, " ") + ").";
  }

  days.forEach(function (day, i) {
    var label = document.createElement("label");
    label.className = "day";
    label.innerHTML =
      '<input type="radio" name="Day" required data-i="' + i + '" value="' +
      day.weekday + " " + day.d + " " + day.month + " " + day.y + '" />' +
      '<span><span class="day-wd">' + day.weekday + '</span>' +
      '<span class="day-num">' + day.d + '</span>' +
      '<span class="day-mo">' + day.month + "</span></span>";
    dayStrip.appendChild(label);
  });

  function renderSlots() {
    var day = selectedDay();
    var previous = form.querySelector('input[name="Time (Lisbon)"]:checked');
    var previousStart = previous ? previous.getAttribute("data-start") : null;
    slotGrid.innerHTML = "";
    if (!day) {
      var hint = document.createElement("p");
      hint.className = "slot-empty";
      hint.textContent = "Choose a day to see the times.";
      slotGrid.appendChild(hint);
      return;
    }
    var len = duration();
    var first = true;
    for (var t = OPEN; t + len <= CLOSE; t += STEP) {
      if (t < LUNCH[1] && t + len > LUNCH[0]) continue;
      var instant = lisbonInstant(day.y, day.m, day.d, t);
      var label = document.createElement("label");
      label.className = "slot";
      var html =
        '<input type="radio" name="Time (Lisbon)" data-start="' + t + '" value="' +
        hhmm(t) + "–" + hhmm(t + len) + '"' + (first ? " required" : "") + " />" +
        '<span><span class="slot-time">' + hhmm(t) + "</span>";
      if (!sameClock) {
        var shift = "";
        var lisbonKey = "" + day.y + pad(day.m) + pad(day.d);
        var vKey = visitorDayKey(instant);
        if (vKey > lisbonKey) shift = " +1 day";
        if (vKey < lisbonKey) shift = " −1 day";
        html += '<span class="slot-local">' + visitorTime(instant) + shift + "</span>";
      }
      html += "</span>";
      label.innerHTML = html;
      slotGrid.appendChild(label);
      if (previousStart === String(t)) label.querySelector("input").checked = true;
      first = false;
    }
  }

  function updateSummary() {
    var day = selectedDay();
    var slot = form.querySelector('input[name="Time (Lisbon)"]:checked');
    if (!day || !slot) {
      summary.textContent = day ? "Pick a time." : "Pick a day and a time.";
      localField.value = "";
      return;
    }
    var start = +slot.getAttribute("data-start");
    var len = duration();
    var instant = lisbonInstant(day.y, day.m, day.d, start);
    var text =
      "Requested: " + day.weekday + " " + day.d + " " + day.month + ", " +
      hhmm(start) + "–" + hhmm(start + len) + " Lisbon time";
    var local = visitorDayLabel(instant) + ", " + visitorTime(instant) + " (" + visitorTZ + ")";
    if (!sameClock) text += ", " + visitorTime(instant) + " your time";
    summary.textContent = text + ".";
    localField.value = local;
  }

  zoneField.value = visitorTZ;
  dayStrip.querySelector("input").checked = true;
  renderSlots();
  updateSummary();

  form.addEventListener("change", function (e) {
    var name = e.target.name;
    if (name === "Day" || name === "Duration") renderSlots();
    updateSummary();
  });
})();
