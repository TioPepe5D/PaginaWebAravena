const RESEND_API = "https://api.resend.com/emails";

function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtCLP(n) {
  return "$" + Number(n).toLocaleString("es-CL") + "\u00a0CLP";
}

function htmlCorreo({ nombre, pedidoId, items, subtotal, comision, total, datosEnvio }) {
  const nPedido = String(pedidoId).slice(0, 8).toUpperCase();
  const env = datosEnvio || {};

  const filaItems = (Array.isArray(items) ? items : []).map(it => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #21262d;color:#c9d1d9;font-size:0.9rem;">
            ${esc(it.nombre)}${it.opcion ? ` <span style="color:#8b949e;font-size:0.82em;">(${esc(it.opcion)})</span>` : ""}
          </td>
          <td style="padding:10px 8px;border-bottom:1px solid #21262d;color:#c9d1d9;font-size:0.9rem;text-align:center;">${esc(String(it.cantidad))}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #21262d;color:#c9d1d9;font-size:0.9rem;text-align:right;white-space:nowrap;">${fmtCLP((it.precio || 0) * (it.cantidad || 1))}</td>
        </tr>`).join("");

  const envioLineas = [
    env.empresa && env.preferencia ? `${esc(env.empresa)} — ${esc(env.preferencia)}` : null,
    env.nombre    ? esc(env.nombre)    : null,
    env.telefono  ? esc(env.telefono)  : null,
    env.rut       ? esc(env.rut)       : null,
    env.ciudad    ? esc(env.ciudad)    : null,
    env.correo    ? esc(env.correo)    : null,
    env.sucursal  ? `Sucursal: ${esc(env.sucursal)}` : null,
    env.domicilio ? esc(env.domicilio) : null,
  ].filter(Boolean).join("<br>");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Pedido confirmado — Joyería Aravena</title>
</head>
<body style="margin:0;padding:0;background:#0d1117;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#0d1117;padding:28px 12px;">
  <tr><td align="center">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#161b22;border-radius:16px;overflow:hidden;border:1px solid #21262d;">

    <!-- HEADER -->
    <tr>
      <td style="background:linear-gradient(135deg,#1e9df1 0%,#0d7ec4 100%);padding:28px 32px;text-align:center;">
        <p style="margin:0 0 6px;color:rgba(255,255,255,0.75);font-size:0.78rem;letter-spacing:1.5px;text-transform:uppercase;">Joyería Aravena</p>
        <h1 style="margin:0;color:#ffffff;font-size:1.45rem;font-weight:700;line-height:1.3;">¡Compra confirmada! ✨</h1>
      </td>
    </tr>

    <!-- SALUDO -->
    <tr>
      <td style="padding:28px 28px 0;">
        <p style="margin:0;color:#c9d1d9;font-size:1rem;line-height:1.5;">
          Hola, <strong style="color:#ffffff;">${esc(nombre)}</strong> 👋
        </p>
        <p style="margin:10px 0 0;color:#8b949e;font-size:0.88rem;line-height:1.65;">
          Tu pago fue aprobado. Coordinaremos el despacho a la brevedad.<br>
          Puedes contactarnos por WhatsApp para cualquier consulta.
        </p>
      </td>
    </tr>

    <!-- N° PEDIDO -->
    <tr>
      <td style="padding:18px 28px 0;">
        <div style="display:inline-block;background:#0d1117;border-radius:10px;padding:12px 18px;border:1px solid #21262d;">
          <span style="color:#8b949e;font-size:0.75rem;text-transform:uppercase;letter-spacing:0.8px;display:block;margin-bottom:4px;">N° de pedido</span>
          <strong style="color:#1e9df1;font-size:1.25rem;letter-spacing:1.5px;">#${nPedido}</strong>
        </div>
      </td>
    </tr>

    <!-- PRODUCTOS -->
    <tr>
      <td style="padding:22px 28px 0;">
        <p style="margin:0 0 10px;color:#8b949e;font-size:0.75rem;text-transform:uppercase;letter-spacing:0.8px;font-weight:600;">Productos</p>
        <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #21262d;border-radius:10px;overflow:hidden;">
          <thead>
            <tr style="background:#0d1117;">
              <th style="padding:9px 14px;text-align:left;color:#8b949e;font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">Producto</th>
              <th style="padding:9px 8px;text-align:center;color:#8b949e;font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">Cant.</th>
              <th style="padding:9px 14px;text-align:right;color:#8b949e;font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">Precio</th>
            </tr>
          </thead>
          <tbody>${filaItems}</tbody>
        </table>
      </td>
    </tr>

    <!-- TOTALES -->
    <tr>
      <td style="padding:16px 28px 0;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding:5px 0;color:#8b949e;font-size:0.88rem;">Subtotal</td>
            <td style="padding:5px 0;color:#c9d1d9;font-size:0.88rem;text-align:right;">${fmtCLP(subtotal)}</td>
          </tr>
          <tr>
            <td style="padding:5px 0;color:#8b949e;font-size:0.82rem;">Comisión bancaria (3%)</td>
            <td style="padding:5px 0;color:#8b949e;font-size:0.82rem;text-align:right;">${fmtCLP(comision)}</td>
          </tr>
          <tr>
            <td style="padding:12px 0 0;color:#ffffff;font-size:0.98rem;font-weight:700;border-top:1px solid #21262d;">Total pagado</td>
            <td style="padding:12px 0 0;color:#1e9df1;font-size:0.98rem;font-weight:700;text-align:right;border-top:1px solid #21262d;">${fmtCLP(total)}</td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- DATOS DE ENVÍO -->
    <tr>
      <td style="padding:22px 28px 0;">
        <p style="margin:0 0 10px;color:#8b949e;font-size:0.75rem;text-transform:uppercase;letter-spacing:0.8px;font-weight:600;">Datos de envío</p>
        <div style="background:#0d1117;border-radius:10px;padding:14px 18px;color:#c9d1d9;font-size:0.88rem;line-height:1.9;border:1px solid #21262d;">
          ${envioLineas || '<span style="color:#484f58;">Sin datos de envío</span>'}
        </div>
      </td>
    </tr>

    <!-- BOTÓN WHATSAPP -->
    <tr>
      <td style="padding:24px 28px 0;text-align:center;">
        <a href="https://wa.me/56966497904"
           style="display:inline-block;background:#25d366;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:999px;font-size:0.93rem;font-weight:700;letter-spacing:0.3px;">
          💬&nbsp; Contactar por WhatsApp
        </a>
      </td>
    </tr>

    <!-- PIE -->
    <tr>
      <td style="padding:24px 28px 28px;">
        <p style="margin:20px 0 0;color:#484f58;font-size:0.76rem;line-height:1.6;text-align:center;border-top:1px solid #21262d;padding-top:20px;">
          Este correo confirma tu pedido y <strong>no reemplaza la boleta ni la factura</strong>.<br>
          Consultas: <a href="mailto:contacto@joyasaravena.cl" style="color:#1e9df1;text-decoration:none;">contacto@joyasaravena.cl</a>
        </p>
      </td>
    </tr>

  </table>
  </td></tr>
</table>
</body>
</html>`;
}

module.exports = async function enviarCorreoConfirmacion({
  nombre, correo, pedidoId, items, subtotal, comision, total, datosEnvio
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[Correo] RESEND_API_KEY no configurada — correo omitido.");
    return;
  }

  const html = htmlCorreo({ nombre, pedidoId, items, subtotal, comision, total, datosEnvio });
  const nPedido = String(pedidoId).slice(0, 8).toUpperCase();

  const resp = await fetch(RESEND_API, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Joyería Aravena <pedidos@joyasaravena.cl>",
      to: [correo],
      reply_to: "contacto@joyasaravena.cl",
      subject: `✨ Pedido confirmado #${nPedido} — Joyería Aravena`,
      html,
    }),
  });

  const resultado = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const msg = resultado?.message || resultado?.name || resp.status;
    console.error("[Correo] Error Resend:", resp.status, JSON.stringify(resultado));
    throw new Error(`Resend ${resp.status}: ${msg}`);
  }
  console.log("[Correo] Enviado a", correo, "| Resend ID:", resultado.id);
};
