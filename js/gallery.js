// Headstart Community Website - gallery.js
// Shows photos from data/gallery.json. The admin edits that file through /admin
// (Decap CMS), so staff can add or remove photos without touching code.
document.addEventListener("DOMContentLoaded", function () {
  var list = document.getElementById("galleryList");
  if (!list) { return; }

  fetch("data/gallery.json", { cache: "no-store" })
    .then(function (res) { if (!res.ok) { throw new Error("HTTP " + res.status); } return res.json(); })
    .then(function (data) {
      var photos = (data && data.photos) || [];
      photos = photos.filter(function (p) { return p && p.image; });
      list.textContent = "";
      if (!photos.length) {
        var empty = document.createElement("li");
        empty.className = "empty-note";
        empty.textContent = "No photos yet. Check back soon!";
        list.appendChild(empty);
        return;
      }
      photos.forEach(function (p) {
        var li = document.createElement("li");
        li.className = "gallery-item";
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "gallery-btn";
        var img = document.createElement("img");
        img.src = p.image;               // set as a property, never as HTML
        img.alt = p.caption || "Headstart community photo";
        img.loading = "lazy";
        img.style.objectPosition = p.position || "center";   // chosen in the admin
        btn.appendChild(img);
        li.appendChild(btn);
        list.appendChild(li);
      });
    })
    .catch(function () {
      // Leave whatever is already in the page (nothing breaks if the file is missing)
    });
});
