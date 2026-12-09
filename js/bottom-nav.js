/* =============================================
   NAVEGACIÓN INFERIOR (estilo app) — solo celular
   Inicio / Catálogo / Pedido. Se arma sola en cada página, resalta la
   pestaña actual y el "Pedido" muestra cuántos productos hay en el carrito.
   ============================================= */
(function () {
  if (document.getElementById("bottom-nav")) return;

  const ruta = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  let activa = "";
  if (ruta === "" || ruta === "index.html" || ruta === "index") activa = "inicio";
  else if (ruta.startsWith("categoria") || ruta.startsWith("producto")) activa = "catalogo";
  else if (ruta.startsWith("carrito")) activa = "pedido";

  const ICON = {
    inicio:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.6 12 3l9 6.6"/><path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/><path d="M9.5 21v-6h5v6"/></svg>',
    catalogo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/></svg>',
    pedido:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
  };

  const nav = document.createElement("nav");
  nav.id = "bottom-nav";
  nav.className = "bottom-nav";
  nav.setAttribute("aria-label", "Navegación");
  nav.innerHTML = `
    <a href="index.html" class="bottom-nav-item${activa === "inicio" ? " activo" : ""}">
      ${ICON.inicio}<span>Inicio</span>
    </a>
    <a href="categoria.html#todos" class="bottom-nav-item${activa === "catalogo" ? " activo" : ""}">
      ${ICON.catalogo}<span>Catálogo</span>
    </a>
    <a href="carrito.html" class="bottom-nav-item${activa === "pedido" ? " activo" : ""}">
      <span class="bottom-nav-ico">${ICON.pedido}<span class="bottom-nav-badge" id="bottom-nav-badge" hidden>0</span></span><span>Pedido</span>
    </a>`;
  document.body.appendChild(nav);

  /* Al tocar la pestaña en la que YA estás, no recarga: solo sube al inicio.
     Entre páginas distintas navega normal (con la transición suave del CSS). */
  nav.addEventListener("click", (e) => {
    const a = e.target.closest(".bottom-nav-item");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    const destino = /index/.test(href) ? "inicio"
                  : /categoria/.test(href) ? "catalogo"
                  : /carrito/.test(href) ? "pedido" : "";
    if (destino !== activa) return;                       // otra página: deja navegar
    if (activa === "catalogo" && location.hash !== "#todos") return; // deja ir a #todos (sin recargar)
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const badge = document.getElementById("bottom-nav-badge");
  function contarCarrito() {
    try {
      const c = JSON.parse(localStorage.getItem("carrito")) || [];
      return c.filter(i => i && !i.regalo).reduce((s, i) => s + (i.cantidad || 1), 0);
    } catch (_) { return 0; }
  }
  function pintarBadge() {
    const n = contarCarrito();
    if (n > 0) { badge.textContent = n > 99 ? "99+" : n; badge.hidden = false; }
    else { badge.hidden = true; }
  }
  pintarBadge();

  /* Se actualiza en vivo: el contador del header ya cambia con cada acción
     del carrito, así que se refleja aquí sin tocar el resto del código. */
  const cont = document.getElementById("carrito-contador");
  if (cont) {
    new MutationObserver(pintarBadge).observe(cont, { childList: true, characterData: true, subtree: true });
  }
  window.addEventListener("storage", e => { if (e.key === "carrito") pintarBadge(); });
})();
