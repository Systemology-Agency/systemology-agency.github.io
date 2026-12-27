// Support form for systemology.agency. No server, no cookies, no storage, nothing in the URL.
// The form opens the visitor's own email app with the message filled in.
// The support address is put together here at send time, so it is never written in any page.
(function () {
  var form = document.getElementById("support-form");
  if (!form) return;
  var loaded = Date.now();
  var status = document.getElementById("form-status");
  var fallback = document.getElementById("form-fallback");

  function field(id) { return document.getElementById(id); }
  function fail(id, text) {
    var e = document.getElementById("e-" + id);
    if (e) e.textContent = text;
    field(id).setAttribute("aria-invalid", text ? "true" : "false");
    return !text;
  }
  function to() { return ["dreamteam", ["systemology", "agency"].join(".")].join("@"); }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = field("name").value.trim();
    var message = field("message").value.trim();
    var ok = fail("name", name ? "" : "Please enter your name.");
    ok = fail("message", message.length >= 10 ? "" : "Please tell us a little more, so we can help.") && ok;
    if (!ok) { status.textContent = ""; return; }

    // Bot traps: the hidden field is filled, or the form is sent under 3 seconds after the page loads.
    if (field("company_site").value || Date.now() - loaded < 3000) {
      status.textContent = "Thank you. Your message is ready.";
      return;
    }

    var subject = "Support request from " + name;
    var body = message + "\n\n" + name;
    window.location.href = "mailto:" + to() + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

    status.textContent = "Your email app should open now with your message ready. Press send there to reach our team.";
    fallback.textContent = "If no email app opened, you can write to " + to() + " from any email account.";
    fallback.hidden = false;
  });
})();
