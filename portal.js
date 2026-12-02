// Portal data is loaded from authenticated API routes once Cloudflare Access is configured.
async function loadPortal() {
  const target = document.getElementById("announcements");
  try {
    const response = await fetch("/api/announcements", { credentials: "include" });
    if (!response.ok) return;
    const items = await response.json();
    if (Array.isArray(items) && items.length) {
      target.replaceChildren(...items.map(item => {
        const p = document.createElement("p");
        p.textContent = item.message;
        return p;
      }));
    }
  } catch (_) {
    // Static portal preview remains available during local development.
  }
}
loadPortal();
