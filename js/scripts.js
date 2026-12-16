/*!
 * Start Bootstrap - Business Casual v7.0.9 (https://startbootstrap.com/theme/business-casual)
 * Copyright 2013-2023 Start Bootstrap
 * Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-business-casual/blob/master/LICENSE)
 */
window.addEventListener("DOMContentLoaded", () => {
  const hours = document.body.querySelectorAll(".list-hours li");
  if (hours.length) {
    const today = hours[new Date().getDay()];
    if (today) today.classList.add("today");
  }
});

/* Price modal
 * One modal per services page; the card button carries the service slug.
 * Prices are kept here so the three language versions share one source.
 */
(function () {
  "use strict";

  var PRICES = {
    "portuguese-lessons": {
      en: {
        title: "European Portuguese Lessons Online",
        lines: [
          "€20 / 50-min lesson",
          "€18/lesson when the month is paid in advance",
          "5-lesson pack: €80 (valid 6 weeks)",
          "10-lesson pack: €150 (valid 3 months)"
        ],
        note: "Prices will increase on 1 January 2027.",
        cta: "Book your lesson now"
      },
      pt: {
        title: "Aulas de português europeu online",
        lines: [
          "20 € / aula de 50 min",
          "18 €/aula com o mês pago adiantado",
          "Pack de 5 aulas: 80 € (válido 6 semanas)",
          "Pack de 10 aulas: 150 € (válido 3 meses)"
        ],
        note: "Os preços vão aumentar a 1 de janeiro de 2027.",
        cta: "Marque já a sua aula"
      },
      fr: {
        title: "Cours de portugais européen en ligne",
        lines: [
          "20 € / cours de 50 min",
          "18 €/cours avec le mois payé d'avance",
          "Pack de 5 cours : 80 € (valable 6 semaines)",
          "Pack de 10 cours : 150 € (valable 3 mois)"
        ],
        note: "Les prix augmenteront le 1er janvier 2027.",
        cta: "Réservez votre cours dès maintenant"
      }
    },
    translation: {
      en: {
        title: "Portuguese–English Translation",
        lines: ["€0.10 per word, minimum €15", "Technical texts quoted separately."]
      },
      pt: {
        title: "Tradução português–inglês",
        lines: ["0,10 € por palavra, mínimo 15 €", "Textos técnicos orçamentados à parte."]
      },
      fr: {
        title: "Traduction portugais–anglais",
        lines: [
          "0,10 € par mot, minimum 15 €",
          "Les textes techniques font l'objet d'un devis séparé."
        ]
      }
    },
    "personal-support": {
      en: {
        title: "Personal Support in Portugal",
        lines: [
          "Call preparation: €20/hour",
          "Accompaniment: €25/hour (transport not included)",
          "Writing in Portuguese: €15/hour (minimum 1 hour)"
        ]
      },
      pt: {
        title: "Apoio pessoal em Portugal",
        lines: [
          "Preparação de chamadas: 20 €/hora",
          "Acompanhamento: 25 €/hora (transporte não incluído)",
          "Escrita em português: 15 €/hora (mínimo 1 hora)"
        ]
      },
      fr: {
        title: "Accompagnement personnel au Portugal",
        lines: [
          "Préparation d'appels : 20 €/heure",
          "Accompagnement : 25 €/heure (transport non inclus)",
          "Rédaction en portugais : 15 €/heure (minimum 1 heure)"
        ]
      }
    },
    bureaucracy: {
      en: {
        title: "Bureaucracy & admin",
        lines: ["€20/hour, minimum 1 hour"]
      },
      pt: {
        title: "Burocracia e papelada",
        lines: ["20 €/hora, mínimo 1 hora"]
      },
      fr: {
        title: "Bureaucratie et paperasse",
        lines: ["20 €/heure, minimum 1 heure"]
      }
    },
    finance: {
      en: {
        title: "Finance & spreadsheets",
        lines: [
          "€25 per spreadsheet",
          "€95.50 with three sessions (guidance, set-up, adjustment)"
        ]
      },
      pt: {
        title: "Finanças e folhas de cálculo",
        lines: [
          "25 € por folha",
          "95,50 € com três sessões (orientação, configuração, ajuste)"
        ]
      },
      fr: {
        title: "Finances et tableurs",
        lines: [
          "25 € par feuille",
          "95,50 € avec trois séances (orientation, configuration, ajustement)"
        ]
      }
    },
    ciple: {
      en: {
        title: "CIPLE A2 Preparation",
        lines: [
          "CIPLE A2 preparation: 10 lessons, €150",
          "Two lessons a week, in the five weeks before the exam",
          "Includes exam simulations"
        ],
        note: "Prices will increase on 1 January 2027.",
        cta: "Book your lesson now"
      },
      pt: {
        title: "Preparação CIPLE A2",
        lines: [
          "Preparação CIPLE A2: 10 aulas, 150 €",
          "Duas aulas por semana, nas cinco semanas antes do exame",
          "Inclui simulações de exame"
        ],
        note: "Os preços vão aumentar a 1 de janeiro de 2027.",
        cta: "Marque já a sua aula"
      },
      fr: {
        title: "Préparation CIPLE A2",
        lines: [
          "Préparation CIPLE A2 : 10 cours, 150 €",
          "Deux cours par semaine, pendant les cinq semaines avant l'examen",
          "Comprend des examens blancs"
        ],
        note: "Les prix augmenteront le 1er janvier 2027.",
        cta: "Réservez votre cours dès maintenant"
      }
    }
  };

  var UI = {
    en: {
      booking: "/booking",
      subject: function (title) {
        return "Prices and questions — " + title;
      },
      body: function (title) {
        return "Hello,\n\nI would like to know more about " + title + ".\n\nThank you!";
      }
    },
    pt: {
      booking: "/pt/booking",
      subject: function (title) {
        return "Preços e dúvidas — " + title;
      },
      body: function (title) {
        return "Olá,\n\nGostaria de saber mais sobre " + title + ".\n\nObrigada!";
      }
    },
    fr: {
      booking: "/fr/booking",
      subject: function (title) {
        return "Prix et questions — " + title;
      },
      body: function (title) {
        return "Bonjour,\n\nJ'aimerais en savoir plus sur " + title + ".\n\nMerci !";
      }
    }
  };

  function initPriceModal() {
    var modalEl = document.getElementById("price-modal");
    if (!modalEl || !window.bootstrap || !window.bootstrap.Modal) return;

    var lang = (document.documentElement.lang || "en").toLowerCase();
    if (lang.indexOf("pt") === 0) {
      lang = "pt";
    } else if (lang.indexOf("fr") === 0) {
      lang = "fr";
    } else {
      lang = "en";
    }

    var ui = UI[lang];
    var modal = new window.bootstrap.Modal(modalEl);
    var titleEl = document.getElementById("price-modal-title");
    var listEl = modalEl.querySelector(".price-list");
    var emailEl = document.getElementById("price-modal-email");
    var bookEl = document.getElementById("price-modal-book");
    var currentSlug = null;

    function dataFor(slug) {
      var entry = PRICES[slug];
      if (!entry) return null;
      return entry[lang] || entry.en;
    }

    function render(slug) {
      var data = dataFor(slug);
      if (!data) return;

      if (titleEl) titleEl.textContent = data.title;

      if (listEl) {
        listEl.classList.remove("is-open");
        while (listEl.firstChild) listEl.removeChild(listEl.firstChild);
        data.lines.forEach(function (line) {
          var item = document.createElement("li");
          item.textContent = line;
          listEl.appendChild(item);
        });
      }

      // Aviso de aumento de preços (Janeiro de 2027) e chamada para marcar já
      var bodyEl = modalEl.querySelector(".modal-body");
      if (bodyEl) {
        var nota = bodyEl.querySelector(".price-note");
        if (nota) nota.parentNode.removeChild(nota);
        if (data.note) {
          nota = document.createElement("p");
          nota.className = "price-note";
          nota.appendChild(document.createTextNode(data.note + " "));
          if (data.cta) {
            var link = document.createElement("a");
            link.className = "text-link";
            link.href = ui.booking + "?service=" + encodeURIComponent(slug);
            link.textContent = data.cta;
            nota.appendChild(link);
          }
          bodyEl.appendChild(nota);
        }
      }

      if (emailEl) {
        emailEl.href =
          "mailto:aulas.napontadalingua@gmail.com?subject=" +
          encodeURIComponent(ui.subject(data.title)) +
          "&body=" +
          encodeURIComponent(ui.body(data.title));
      }

      if (bookEl) {
        bookEl.href = ui.booking + "?service=" + encodeURIComponent(slug);
      }
    }

    function replaceHash(hash) {
      try {
        window.history.replaceState(null, "", hash);
      } catch (error) {
        /* Some preview contexts do not allow history changes. */
      }
    }

    function clearHash() {
      if (window.location.hash.indexOf("#prices-") === 0) {
        replaceHash(window.location.pathname + window.location.search);
      }
    }

    modalEl.addEventListener("show.bs.modal", function (event) {
      var trigger = event.relatedTarget;
      var slug = trigger && trigger.getAttribute ? trigger.getAttribute("data-service") : null;
      if (!slug || !PRICES[slug]) slug = currentSlug;
      if (!slug || !PRICES[slug]) slug = "portuguese-lessons";
      currentSlug = slug;
      render(slug);
      replaceHash("#prices-" + slug);
    });

    modalEl.addEventListener("shown.bs.modal", function () {
      if (listEl) listEl.classList.add("is-open");
    });

    modalEl.addEventListener("hide.bs.modal", function () {
      if (listEl) listEl.classList.remove("is-open");
      clearHash();
    });

    var deepLink = /^#prices-([a-z-]+)$/.exec(window.location.hash);
    if (deepLink && PRICES[deepLink[1]]) {
      currentSlug = deepLink[1];
      render(deepLink[1]);
      modal.show();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPriceModal);
  } else {
    initPriceModal();
  }
})();

/* Inscrição no grupo de conversação: formulário nativo, envio para /api/signup.
   Se a função responder que não está configurada, mostramos o email em vez de falhar em silêncio. */
(function () {
  const form = document.getElementById("conv-signup");
  if (!form) return;
  const estado = form.querySelector(".conv-form-status");
  const botao = form.querySelector('button[type="submit"]');
  const email = form.getAttribute("data-fallback-email") || "aulas.napontadalingua@gmail.com";
  const assunto = form.getAttribute("data-fallback-subject") || "Conversation group - sign me up";

  const dizer = (texto, tipo) => {
    if (!estado) return;
    estado.textContent = texto;
    estado.setAttribute("data-state", tipo || "");
  };

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    if (botao) botao.disabled = true;
    dizer("", "");
    const dados = {
      email: (form.email.value || "").trim(),
      name: (form.name.value || "").trim(),
      student: (form.querySelector('input[name="student"]:checked') || {}).value || "not_student",
      website: (form.website.value || "").trim(),
    };
    try {
      const r = await fetch("/api/signup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(dados),
      });
      const corpo = await r.json().catch(() => ({}));
      if (r.ok && corpo.ok) {
        dizer(form.getAttribute("data-msg-ok") || "Thank you. Check your inbox.", "ok");
        form.reset();
      } else if (corpo.code === "no-token" || r.status === 503) {
        dizer(
          (form.getAttribute("data-msg-manual") || "Please email us and we will sign you up by hand: ") + email,
          "error"
        );
      } else if (corpo.code === "bad-email") {
        dizer(form.getAttribute("data-msg-bademail") || "That email does not look right.", "error");
      } else {
        dizer(
          (form.getAttribute("data-msg-error") || "Something went wrong. Please email us: ") + email,
          "error"
        );
      }
    } catch (e) {
      dizer(
        (form.getAttribute("data-msg-error") || "Something went wrong. Please email us: ") + email,
        "error"
      );
    } finally {
      if (botao) botao.disabled = false;
    }
  });
})();

/* Seta flutuante para voltar ao topo */
(function () {
  if (document.getElementById("back-to-top")) return;
  const b = document.createElement("button");
  b.id = "back-to-top";
  b.className = "back-to-top";
  b.type = "button";
  b.setAttribute("aria-label", "Back to top");
  b.innerHTML = "&#8593;";
  document.body.appendChild(b);
  const muda = () => {
    if (window.scrollY > 400) b.classList.add("is-visible");
    else b.classList.remove("is-visible");
  };
  b.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", muda, { passive: true });
  muda();
})();
