// MediPortal shared code: storage, session, header, helpers.
(function () {
  const K = { session: "mp_session", patients: "mp_patients", requests: "mp_requests", seq: "mp_seq" };
  const SESSION_MINUTES = 20;

  const MP = {
    load(k, def) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } },
    save(k, v) { localStorage.setItem(k, JSON.stringify(v)); },

    seed() {
      if (!localStorage.getItem(K.patients)) MP.save(K.patients, MP_DATA.patients);
      if (!localStorage.getItem(K.requests)) MP.save(K.requests, []);
      // Each new browser session starts numbering at a different point, so references look unique across demo runs.
      if (!localStorage.getItem(K.seq)) MP.save(K.seq, 100000 + Math.floor(Math.random() * 800000));
    },
    resetData() { [K.patients, K.requests, K.seq].forEach(k => localStorage.removeItem(k)); MP.seed(); },

    // ---- session ----
    login(username, password) {
      const u = MP_DATA.users.find(x => x.username === username && x.password === password);
      if (!u) return false;
      MP.save(K.session, { username: u.username, display: u.display, expires: Date.now() + SESSION_MINUTES * 60000 });
      return true;
    },
    logout() { localStorage.removeItem(K.session); location.href = "index.html"; },
    session() {
      const s = MP.load(K.session, null);
      if (!s) return null;
      if (Date.now() > s.expires) { localStorage.removeItem(K.session); return "expired"; }
      return s;
    },
    requireLogin(activeTab) {
      MP.seed();
      const s = MP.session();
      if (!s || s === "expired") {
        const here = location.pathname.split("/").pop() + location.search;
        location.replace("index.html?" + (s === "expired" ? "expired=1&" : "") + "next=" + encodeURIComponent(here));
        throw new Error("redirecting to login");
      }
      s.expires = Date.now() + SESSION_MINUTES * 60000; // sliding expiry
      MP.save(K.session, s);
      MP.renderHeader(s, activeTab);
      return s;
    },

    renderHeader(s, active) {
      const tabs = [
        ["home", "home.html", "Home"],
        ["patients", "patients.html", "Patients"],
        ["requests", "requests.html", "Medicine Requests"],
        ["status", "status.html", "Request Status"],
        ["backoffice", "backoffice.html", "Back Office"]
      ];
      const el = document.getElementById("mp-header");
      el.innerHTML =
        '<div class="titlebar"><div><span class="app">MediPortal</span><span class="ver">Pharmacy Request Management System v4.2.1</span></div>' +
        '<div class="user">Logged in as <b id="current-user">' + MP.esc(s.username) + '</b><a href="#" id="logout-link">Log out</a></div></div>' +
        '<div class="tabs">' + tabs.map(t => '<a id="tab-' + t[0] + '" href="' + t[1] + '" class="' + (t[0] === active ? "active" : "") + '">' + t[2] + "</a>").join("") + "</div>";
      document.getElementById("logout-link").onclick = e => { e.preventDefault(); MP.logout(); };
    },

    // ---- data ----
    patients() { return MP.load(K.patients, []); },
    findPatient(id) { return MP.patients().find(p => p.id_number === String(id).trim()); },
    addPatient(p) { const all = MP.patients(); all.push(p); MP.save(K.patients, all); },
    requests() { return MP.load(K.requests, []); },
    findRequest(ref) { return MP.requests().find(r => r.reference === String(ref).trim().toUpperCase()); },
    addRequest(r) {
      const seq = MP.load(K.seq, 100231) + 1;
      MP.save(K.seq, seq);
      r.reference = "MR-" + seq;
      r.created_at = new Date().toISOString();
      const all = MP.requests(); all.unshift(r); MP.save(K.requests, all);
      return r;
    },
    // Status moves on with time, so a later "check status" shows progress.
    statusOf(r) {
      const mins = (Date.now() - new Date(r.created_at).getTime()) / 60000;
      if (mins < 2) return "Submitted";
      if (mins < 5) return "Approved - Dispensing";
      return "Ready for collection";
    },
    medicine(code) { return MP_DATA.medicines.find(m => m.code === code); },

    // ---- helpers ----
    qs(name) { return new URLSearchParams(location.search).get(name); },
    esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); },
    fmtDate(iso) { const d = new Date(iso); return d.toLocaleDateString("en-ZA") + " " + d.toLocaleTimeString("en-ZA", { hour: "2-digit", minute: "2-digit" }); },
    showMsg(id, kind, text) { const el = document.getElementById(id); el.className = "msg " + kind; el.innerHTML = text; el.classList.remove("hidden"); },

    // Minimal one-page PDF (Helvetica, ASCII text) so "Download PDF" produces a real file.
    makePdf(lines) {
      const clean = s => String(s).replace(/[^\x20-\x7E]/g, "?").replace(/([\\()])/g, "\\$1");
      const content = "BT /F1 11 Tf 50 790 Td 15 TL " + lines.map(l => "(" + clean(l) + ") Tj T*").join(" ") + " ET";
      const objs = [
        "<< /Type /Catalog /Pages 2 0 R >>",
        "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
        "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
        "<< /Length " + content.length + " >>\nstream\n" + content + "\nendstream"
      ];
      let pdf = "%PDF-1.4\n";
      const offsets = [];
      objs.forEach((o, i) => { offsets.push(pdf.length); pdf += (i + 1) + " 0 obj\n" + o + "\nendobj\n"; });
      const xref = pdf.length;
      pdf += "xref\n0 " + (objs.length + 1) + "\n0000000000 65535 f \n" + offsets.map(o => String(o).padStart(10, "0") + " 00000 n \n").join("");
      pdf += "trailer\n<< /Size " + (objs.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF";
      return new Blob([pdf], { type: "application/pdf" });
    }
  };
  window.MP = MP;
})();
