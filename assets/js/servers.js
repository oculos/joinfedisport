// The servers in the Fedisport network that chose to be listed (api.joinfedisport.org).
(function () {
  const grid = document.getElementById("servers");
  const count = document.getElementById("n-servers");
  const api = (grid && grid.dataset.api) || "https://api.joinfedisport.org/instances";
  fetch(api, { headers: { Accept: "application/json" } })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((list) => {
      if (count && list.length) count.textContent = String(list.length);
      if (!grid) return;
      grid.textContent = "";
      if (!list.length) {
        grid.innerHTML = '<p class="muted">No server is listed yet. Run one, and join the network from its Admin → Site page.</p>';
        return;
      }
      for (const s of list) {
        const a = document.createElement("a");
        a.className = "server";
        a.href = "https://" + s.domain;
        a.rel = "noopener";
        const name = document.createElement("strong");
        name.textContent = s.name || s.domain;
        const domain = document.createElement("span");
        domain.className = "domain";
        domain.textContent = s.domain;
        const desc = document.createElement("span");
        desc.textContent = s.description || "";
        const meta = document.createElement("span");
        meta.className = "meta";
        const tag = document.createElement("span");
        tag.className = "tag" + (s.registrations ? "" : " closed");
        tag.textContent = s.registrations ? "Takes sign-ups" : "By invitation";
        meta.append(tag, document.createTextNode(
          (s.users != null ? `  ·  ${s.users} ${s.users === 1 ? "person" : "people"}` : "") +
          (s.version ? `  ·  Fedisport ${s.version}` : "")));
        a.append(name, domain);
        if (s.description) a.append(desc);
        a.append(meta);
        grid.append(a);
      }
    })
    .catch(() => {
      if (grid) grid.innerHTML = '<p class="muted">The list couldn\'t be loaded right now. Try again in a moment.</p>';
    });
})();
