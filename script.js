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
