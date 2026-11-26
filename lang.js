// Shows the page in one language: ?lang=en or ?lang=de (the app sends its
// own), German otherwise. The buttons switch it and keep the choice in the
// address, so a shared link opens the same way.
(function () {
  document.documentElement.classList.add("js");
  var params = new URLSearchParams(location.search);
  var wanted = params.get("lang") === "en" ? "en" : "de";
  function show(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("article[lang]").forEach(function (a) {
      a.hidden = a.lang !== lang;
    });
    document.querySelectorAll(".langs button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    document.querySelectorAll("[data-de]").forEach(function (el) {
      el.textContent = el.dataset[lang];
    });
    // Links to the other pages keep the language.
    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!/^[a-z-]+\.html(\?lang=(de|en))?$/.test(href)) return;
      a.setAttribute("href", href.split("?")[0] + "?lang=" + lang);
    });
    var url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }
  document.querySelectorAll(".langs button").forEach(function (b) {
    b.addEventListener("click", function () {
      show(b.dataset.lang);
    });
  });
  show(wanted);
})();
