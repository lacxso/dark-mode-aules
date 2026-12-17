const CLAVE = "aulesOscuro";
const raiz = document.documentElement;

function aplicar(activo) {
  raiz.toggleAttribute("data-aules-oscuro", activo);
  try { localStorage.setItem(CLAVE, activo ? "1" : "0"); } catch {}
}

// Se aplica antes de pintar la página para evitar el fogonazo blanco
let guardado = null;
try { guardado = localStorage.getItem(CLAVE); } catch {}
raiz.toggleAttribute("data-aules-oscuro", guardado !== "0");

chrome.storage.local.get({ [CLAVE]: true }, (d) => aplicar(d[CLAVE]));
chrome.storage.onChanged.addListener((cambios, area) => {
  if (area === "local" && cambios[CLAVE]) aplicar(cambios[CLAVE].newValue);
});
