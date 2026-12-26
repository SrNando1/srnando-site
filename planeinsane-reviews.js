// Plane Insane: review form + review wall.
//
// Sending: the form posts to FormSubmit, so every review reaches the owner's
// inbox first. Nothing is published automatically.
// Wall: shows the reviews listed in planeinsane-reviews-data.js. To publish
// one, run: node tools/reviews.js add "Name" 5 "Review text"
(function () {
  var form = document.getElementById("review-form");
  var wall = document.getElementById("review-wall");
  if (!form || !wall) return;

  var name = document.getElementById("review-name");
  var text = document.getElementById("review-text");
  var chars = document.getElementById("review-chars");
  var status = document.getElementById("review-status");
  var button = form.querySelector("button[type=submit]");
  var ENDPOINT = "https://formsubmit.co/ajax/fernandosantosav135@gmail.com";

  function t(en, pt) {
    return window.i18n ? window.i18n.t(en, pt) : en;
  }
  function say(ok, en, pt) {
    status.className = "pi-status " + (ok ? "is-ok" : "is-error");
    status.textContent = t(en, pt);
  }
  function stars(n) {
    n = Math.max(0, Math.min(5, Math.round(n)));
    return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n);
  }

  text.addEventListener("input", function () {
    chars.textContent = text.value.length + " / 400";
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var checked = form.querySelector("input[name=Rating]:checked");
    var n = name.value.trim();
    var d = text.value.trim();
    if (!checked) {
      say(false, "Please choose a rating from 1 to 5 stars.", "Escolhe uma classificação de 1 a 5 estrelas.");
      return;
    }
    if (n.length < 2) {
      say(false, "Please enter a name or nickname (at least 2 characters).", "Escreve um nome ou pseudónimo (pelo menos 2 caracteres).");
      name.focus();
      return;
    }
    if (d.length < 10) {
      say(false, "Please write your review (at least 10 characters).", "Escreve a tua opinião (pelo menos 10 caracteres).");
      text.focus();
      return;
    }
    if (form.elements["_honey"].value) return; // a bot filled the hidden field

    button.disabled = true;
    say(true, "Sending…", "A enviar…");
    var lang = t("English", "Português");
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        Rating: checked.value + " / 5",
        Name: n,
        Review: d,
        Language: lang,
        _subject: "New Plane Insane review — SrNando Company site",
        _captcha: "false",
        _template: "table"
      })
    })
      .then(function (r) {
        if (!r.ok) throw new Error("bad status");
        form.reset();
        chars.textContent = "0 / 400";
        say(true, "Thank you! Your review was sent. If it fits, it will appear here soon.", "Obrigado! A tua opinião foi enviada. Se fizer sentido, vai aparecer aqui em breve.");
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
  var data = window.PI_REVIEWS;
  var items = (Array.isArray(data) ? data : []).filter(function (x) {
    return x && x.name && x.review && x.rating >= 1 && x.rating <= 5;
  });
  var shown = items.slice().reverse();

  function render() {
    var avg = items.length
      ? items.reduce(function (s, x) { return s + x.rating; }, 0) / items.length
      : 0;
    document.getElementById("review-avg").textContent = items.length ? avg.toFixed(1).replace(".", t(".", ",")) : "–";
    document.getElementById("review-avg-stars").textContent = stars(avg);
    document.getElementById("review-count").textContent = items.length
      ? items.length + " " + (items.length === 1 ? t("review", "opinião") : t("reviews", "opiniões"))
      : t("No reviews yet", "Ainda sem opiniões");

    wall.textContent = "";
    if (!shown.length) {
      var li = document.createElement("li");
      li.className = "pi-wall-empty";
      li.textContent = t("No reviews yet. Be the first to review Plane Insane!", "Ainda não há opiniões. Sê o primeiro a avaliar o Plane Insane!");
      wall.appendChild(li);
      return;
    }
    shown.forEach(function (it) {
      var li = document.createElement("li");
      li.className = "pi-wall-item";
      var top = document.createElement("div");
      top.className = "pi-review-top";
      var st = document.createElement("span");
      st.className = "pi-stars";
      st.textContent = stars(it.rating);
      st.setAttribute("role", "img");
      st.setAttribute("aria-label", it.rating + " / 5");
      top.appendChild(st);
      var p = document.createElement("p");
      p.className = "pi-wall-text";
      p.textContent = it.review;
      var head = document.createElement("div");
      head.className = "pi-wall-head";
      var who = document.createElement("strong");
      who.className = "pi-wall-name";
      who.textContent = it.name;
      head.appendChild(who);
      var when = fmtDate(it.date);
      if (when) {
        var time = document.createElement("span");
        time.className = "pi-wall-date";
        time.textContent = when;
        head.appendChild(time);
      }
      li.appendChild(top);
      li.appendChild(p);
      li.appendChild(head);
      wall.appendChild(li);
    });
  }
  render();
  document.addEventListener("i18n:change", render);
})();
