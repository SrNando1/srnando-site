// Plane Insane: idea form + idea wall.
//
// Sending: the form posts to FormSubmit (like the other forms of the site), so
// every idea reaches the owner's inbox first. Nothing is published
// automatically.
// Wall: shows the ideas listed in planeinsane-ideas-data.js. To publish an idea,
// run: node tools/ideas.js add "Name" "Idea"   (see tools/ideas.js for list/remove).
(function () {
  var form = document.getElementById("idea-form");
  var wall = document.getElementById("idea-wall");
  if (!form || !wall) return;

  var nick = document.getElementById("idea-nick");
  var text = document.getElementById("idea-text");
  var count = document.getElementById("idea-count");
  var status = document.getElementById("idea-status");
  var button = form.querySelector("button[type=submit]");
  var ENDPOINT = "https://formsubmit.co/ajax/fernandosantosav135@gmail.com";

  function t(en, pt) {
    return window.i18n ? window.i18n.t(en, pt) : en;
  }
  function say(ok, en, pt) {
    status.className = "pi-status " + (ok ? "is-ok" : "is-error");
    status.textContent = t(en, pt);
  }

  text.addEventListener("input", function () {
    count.textContent = text.value.length + " / 500";
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = nick.value.trim();
    var d = text.value.trim();
    var honey = form.elements["_honey"].value;
    if (n.length < 2) {
      say(false, "Please enter a name or nickname (at least 2 characters).", "Escreve um nome ou pseudónimo (pelo menos 2 caracteres).");
      nick.focus();
      return;
    }
    if (d.length < 10) {
      say(false, "Please describe your idea (at least 10 characters).", "Descreve a tua ideia (pelo menos 10 caracteres).");
      text.focus();
      return;
    }
    if (honey) return; // a bot filled the hidden field

    button.disabled = true;
    say(true, "Sending…", "A enviar…");
    form.elements["Language"].value = t("English", "Português");
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        Name: n,
        Idea: d,
        Language: form.elements["Language"].value,
        _subject: "New Plane Insane idea — SrNando Company site",
        _captcha: "false",
        _template: "table"
      })
    })
      .then(function (r) {
        if (!r.ok) throw new Error("bad status");
        form.reset();
        count.textContent = "0 / 500";
        say(true, "Thank you! Your idea was sent. If it fits, it will appear on the wall soon.", "Obrigado! A tua ideia foi enviada. Se fizer sentido, vai aparecer no mural em breve.");
      })
      .catch(function () {
        say(false, "Could not send right now. Please try again, or email me directly.", "Não foi possível enviar agora. Tenta outra vez ou escreve-me por email.");
      })
      .then(function () {
        button.disabled = false;
      });
  });

  // ----- the wall -----
  function fmtDate(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    return d.toLocaleDateString(window.i18n && window.i18n.lang === "pt" ? "pt-PT" : "en-GB", {
      day: "numeric", month: "short", year: "numeric"
    });
  }
  var items = [];
  function render() {
    wall.textContent = "";
    if (!items.length) {
      var li = document.createElement("li");
      li.className = "pi-wall-empty";
      li.textContent = t("No ideas on the wall yet. Be the first!", "Ainda não há ideias no mural. Sê o primeiro!");
      wall.appendChild(li);
      return;
    }
    items.forEach(function (it) {
      var li = document.createElement("li");
      li.className = "pi-wall-item";
      var head = document.createElement("div");
      head.className = "pi-wall-head";
      var who = document.createElement("strong");
      who.className = "pi-wall-name";
      who.textContent = it.name || it.nickname;
      head.appendChild(who);
      var when = fmtDate(it.date);
      if (when) {
        var time = document.createElement("span");
        time.className = "pi-wall-date";
        time.textContent = when;
        head.appendChild(time);
      }
      var p = document.createElement("p");
      p.className = "pi-wall-text";
      p.textContent = it.idea;
      li.appendChild(p);
      li.appendChild(head);
      wall.appendChild(li);
    });
  }
  var data = window.PI_IDEAS;
  items = (Array.isArray(data) ? data : [])
    .filter(function (x) { return x && (x.name || x.nickname) && x.idea; })
    .reverse();
  render();
  document.addEventListener("i18n:change", render);
})();
