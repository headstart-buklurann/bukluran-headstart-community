// Headstart Community Website - volunteer.js
// Sends the volunteer sign-up form to a Google Sheet through a Google Apps Script.
// To use a different Apps Script, replace the link below with your own "Web app" URL.
var GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxxwAuEMpvGBGCwS3OX7_Hk_0I16en1Ed2asjgstjHqsmu3jlhrHsCXDn6g_-3hO-6u/exec";

document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("volunteerForm");
  var feedback = document.getElementById("formFeedback");
  if (!form || !feedback) { return; }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var submitBtn = form.querySelector("button[type='submit']");
    var name = document.getElementById("volunteerName").value.trim();
    var selected = form.querySelector("input[name='task']:checked");
    var task = selected ? selected.value : "";
    var experience = document.getElementById("volunteerExperience").value.trim();

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";
    feedback.className = "form-feedback";
    feedback.textContent = "";

    // "no-cors" lets the browser send the data to Google without reading the reply
    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ name: name, task: task, experience: experience })
    })
      .then(function () {
        feedback.className = "form-feedback success";
        feedback.textContent = "Thank you, " + (name || "Volunteer") +
          "! Your sign-up for \"" + task + "\" has been recorded.";
        form.reset();
      })
      .catch(function () {
        feedback.className = "form-feedback error";
        feedback.textContent = "Could not send your sign-up. Please try again.";
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit";
      });
  });
});
