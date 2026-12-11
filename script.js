document.getElementById("f").addEventListener("submit", function (e) {
  e.preventDefault();
  var d = new FormData(e.target);
  var body =
    "Demande de devis CYAM Corporation\n\nNom : " +
    d.get("nom") +
    "\nTéléphone : " +
    (d.get("tel") || "Non renseigné") +
    "\n\nBesoin :\n" +
    d.get("msg");
  var whatsappUrl =
    "https://wa.me/33759591553?text=" + encodeURIComponent(body);
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

var heroPane = document.querySelector(".hero .pane");
if (heroPane) {
  function runHeroScan() {
    heroPane.classList.remove("is-scanning");
    void heroPane.offsetWidth;
    heroPane.classList.add("is-scanning");
  }

  var lastScrollY = window.scrollY;
  var scrollDirection = "none";
  var heroPaneBottom = heroPane.getBoundingClientRect().bottom + window.scrollY;
  var hasPassedHero = window.scrollY >= heroPaneBottom;
  var wasHeroVisible = true;

  runHeroScan();

  window.addEventListener(
    "scroll",
    function () {
      var currentScrollY = window.scrollY;
      if (currentScrollY !== lastScrollY) {
        scrollDirection = currentScrollY < lastScrollY ? "up" : "down";
        lastScrollY = currentScrollY;
        if (currentScrollY >= heroPaneBottom) {
          hasPassedHero = true;
        }

        if (!("IntersectionObserver" in window)) {
          var heroRect = heroPane.getBoundingClientRect();
          var isHeroVisible =
            heroRect.bottom > 0 && heroRect.top < window.innerHeight;

          if (
            isHeroVisible &&
            !wasHeroVisible &&
            hasPassedHero &&
            scrollDirection === "up"
          ) {
            runHeroScan();
          }
          wasHeroVisible = isHeroVisible;
        }
      }
    },
    { passive: true },
  );

  if ("IntersectionObserver" in window) {
    var heroObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (
            entry.isIntersecting &&
            hasPassedHero &&
            scrollDirection === "up"
          ) {
            runHeroScan();
          }
        });
      },
      { threshold: 0.25 },
    );

    heroObserver.observe(heroPane);
  }
}
