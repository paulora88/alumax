const WHATS = "5515988117872";

function makeWhatsLink() {
  const msg =
    "Olá! Quero um orçamento de esquadrias (Sorocaba e Região). " +
    "Tipo: ____ | Medidas aprox.: ____ | Cidade/Bairro: ____ | Cor/vidro: ____ .";
  return `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
}

const links = [
  "btnWhatsTop",
  "btnWhatsHero",
  "btnWhatsCard",
  "btnWhatsOrc",
  "btnWhatsFooter"
].map(id => document.getElementById(id)).filter(Boolean);

const wlink = makeWhatsLink();
links.forEach(a => a.setAttribute("href", wlink));

document.getElementById("whatsText").textContent = "+55 (15) 98811-7872";
document.getElementById("year").textContent = new Date().getFullYear();

window.addEventListener("load", () => {
  if (window.instgrm?.Embeds?.process) window.instgrm.Embeds.process();
});