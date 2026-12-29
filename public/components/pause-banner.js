/*
 * Aviso "Datos en pausa" (componente aislado).
 * Para quitarlo: borra este archivo y la línea <script src="/components/pause-banner.js">
 * de public/index.html.
 */
(function () {
  var TEXTO = "Datos en pausa desde el 18 dic — Vinted está bloqueando el escaneo. " +
              "El histórico se mantiene consultable.";

  var css = document.createElement("style");
  css.textContent =
    ".pause-banner{position:relative;z-index:1;box-sizing:border-box;width:100%;" +
    "padding:10px 16px;background:#f59e0b;color:#1f1300;" +
    "font:600 14px/1.4 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;" +
    "text-align:center;overflow-wrap:anywhere}" +
    "@media (max-width:760px){.pause-banner{font-size:13px;padding:9px 12px}}";
  document.head.appendChild(css);

  function montar() {
    if (document.querySelector(".pause-banner")) return;
    var div = document.createElement("div");
    div.className = "pause-banner";
    div.setAttribute("role", "status");
    div.textContent = TEXTO;
    document.body.insertBefore(div, document.body.firstChild);
  }
  if (document.body) montar();
  else document.addEventListener("DOMContentLoaded", montar);
})();
