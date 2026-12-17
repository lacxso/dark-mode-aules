const CLAVE = "aulesOscuro";
const casilla = document.getElementById("activo");
chrome.storage.local.get({ [CLAVE]: true }, (d) => { casilla.checked = d[CLAVE]; });
casilla.addEventListener("change", () => chrome.storage.local.set({ [CLAVE]: casilla.checked }));
