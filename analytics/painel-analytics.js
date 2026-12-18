/*
  Medição anônima do Painel do fim de semana.
  Sem cookie, sem localStorage e sem identificador criado por este arquivo.
  Só envia eventos agregados para o Umami quando houver um websiteId configurado.
  Respeita Do Not Track e Global Privacy Control.
*/
(function () {
  "use strict";

  var config = window.PAINEL_ANALYTICS || {};
  var websiteId = String(config.websiteId || "").trim();
  var scriptUrl = String(config.scriptUrl || "https://cloud.umami.is/script.js").trim();
  var enabled = config.enabled !== false && websiteId.length > 0;
  var privacySignal = navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true;

  function slug(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60);
  }

  function track(name, data) {
    if (!enabled || privacySignal || typeof window.umami !== "object" || !window.umami) return;
    try {
      window.umami.track(slug(name) || "evento", data || {});
    } catch (error) {
      // Medição nunca pode quebrar o painel.
    }
  }

  window.painelTrack = track;

  if (!enabled || privacySignal) return;

  var script = document.createElement("script");
  script.defer = true;
  script.src = scriptUrl;
  script.setAttribute("data-website-id", websiteId);
  script.setAttribute("data-do-not-track", "true");
  script.setAttribute("data-exclude-search", "true");
  script.setAttribute("data-exclude-hash", "true");
  document.head.appendChild(script);

  document.addEventListener("click", function (event) {
    var target = event.target.closest("[data-analytics-event], a, button, [role='button']");
    if (!target) return;

    var explicit = target.getAttribute("data-analytics-event");
    var label = target.getAttribute("data-analytics-label") || target.getAttribute("aria-label") || target.textContent;
    var href = target.getAttribute("href") || "";
    var external = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0;

    if (explicit) {
      track(explicit, { item: slug(label) });
      return;
    }

    if (external) {
      var host = "";
      try { host = new URL(href).hostname.replace(/^www\./, ""); } catch (error) {}
      track("clique-link-externo", { destino: slug(host), item: slug(label) });
      return;
    }

    if (target.tagName === "BUTTON" || target.getAttribute("role") === "button") {
      track("clique-botao", { item: slug(label) });
    }
  }, { passive: true });

  var seenSections = {};
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var name = slug(entry.target.getAttribute("data-analytics-section") || entry.target.id);
        if (!name || seenSections[name]) return;
        seenSections[name] = true;
        track("viu-secao", { secao: name });
      });
    }, { threshold: 0.35 });

    document.querySelectorAll("[data-analytics-section]").forEach(function (section) {
      observer.observe(section);
    });
  }
})();
