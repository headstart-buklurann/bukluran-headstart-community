// Headstart Community Website - events.js
// Shows events from data/events.json. The admin edits that file through /admin
// (Decap CMS), so no code changes are needed to add or remove an event.
document.addEventListener("DOMContentLoaded", function () {
  var upcomingBox = document.getElementById("upcomingEvents");
  var pastBox = document.getElementById("pastEvents");
  var previewBox = document.getElementById("eventsPreview");
  if (!upcomingBox && !previewBox) { return; }   // this page has no events area

  var MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  // Read a date such as "2026-12-20" (extra time text after it is ignored)
  function parseDate(str) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(String(str || "").trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) { node.className = className; }
    if (text) { node.textContent = text; }   // textContent keeps typed text safe
    return node;
  }

  function makeCard(ev) {
    var li = el("li", "event-card");

    var badge = el("div", "event-date");
    badge.appendChild(el("span", "event-month", MONTHS[ev.date.getMonth()]));
    badge.appendChild(el("span", "event-day", String(ev.date.getDate())));
    badge.appendChild(el("span", "event-year", String(ev.date.getFullYear())));

    var info = el("div", "event-info");
    info.appendChild(el("h3", "", ev.title));
    if (ev.location) { info.appendChild(el("p", "event-meta", ev.location)); }
    if (ev.description) { info.appendChild(el("p", "", ev.description)); }
    if (ev.image) {
      var img = el("img", "event-photo");
      img.src = ev.image.replace(/^\/+/, "");   // keep the path relative for GitHub Pages
      img.alt = ev.title;
      img.loading = "lazy";
      img.style.objectPosition = ev.position;   // chosen in the admin
      info.appendChild(img);
    }

    li.appendChild(badge);
    li.appendChild(info);
    return li;
  }

  function fill(box, list, emptyText) {
    if (!box) { return; }
    box.innerHTML = "";
    if (!list.length) {
      box.appendChild(el("li", "events-empty", emptyText));
      return;
    }
    list.forEach(function (ev) { box.appendChild(makeCard(ev)); });
  }

  function showMessage(text) {
    fill(upcomingBox, [], text);
    fill(pastBox, [], "");
    fill(previewBox, [], text);
  }

  fetch("data/events.json")
    .then(function (res) {
      if (!res.ok) { throw new Error("HTTP " + res.status); }
      return res.json();
    })
    .then(function (data) {
      var list = Array.isArray(data.events) ? data.events : [];
      var events = [];
      list.forEach(function (e) {
        var date = parseDate(e.date);
        if (!e.title || !date) { return; }       // skip incomplete entries
        events.push({
          title: e.title, date: date,
          location: e.location || "", image: e.image || "", position: e.position || "center",
          description: e.description || ""
        });
      });

      var today = new Date(); today.setHours(0, 0, 0, 0);
      var upcoming = events.filter(function (e) { return e.date >= today; })
                           .sort(function (a, b) { return a.date - b.date; });
      var past = events.filter(function (e) { return e.date < today; })
                       .sort(function (a, b) { return b.date - a.date; });

      var none = "No upcoming events posted yet. Check back soon!";
      fill(upcomingBox, upcoming, none);
      fill(pastBox, past, "No past events yet.");
      fill(previewBox, upcoming.slice(0, 3), none);
    })
    .catch(function () {
      showMessage("We could not load the events right now. Please try again later.");
    });
});
