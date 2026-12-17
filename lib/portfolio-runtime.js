import { validateInvoice, invoiceTests } from "./invoice-validation.mjs";
import { cases } from "./project-cases";
export function mountPortfolio() {
  const controller = new AbortController();
  const signal = controller.signal;
  const cmd = document.querySelector("#commandDialog"),
    cs = document.querySelector("#commandSearch"),
    recruiter = document.querySelector("#recruiterDialog");
  const previewDialog = document.querySelector("#websitePreview");
  const dialogs = [cmd, recruiter, previewDialog],
    dialogOrigins = new WeakMap();
  function showDialog(dialog) {
    if (dialog.open) return;
    let origin = document.activeElement;
    const activeParent = origin?.closest("dialog");
    if (activeParent) origin = dialogOrigins.get(activeParent) || document.querySelector("#command");
    for (const d of dialogs) if (d !== dialog && d.open) d.close();
    dialogOrigins.set(dialog, origin);
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }
  for (const d of dialogs) {
    d.addEventListener("close", () => {
      if (dialogs.some(x => x.open)) return;
      document.body.style.overflow = "";
      const origin = dialogOrigins.get(d);
      (origin?.isConnected ? origin : document.querySelector("#command"))?.focus({ preventScroll: true });
    }, {
      signal
    });
    d.addEventListener("click", e => {
      if (e.target === d) d.close();
    }, {
      signal
    });
  }
  function showCase(key) {
    const details = document.getElementById("case-" + key);
    if (!details) return;
    const card = details.closest(".project");
    if (card?.hidden) document.querySelector('.filter[data-filter="all"]')?.click();
    const summary = details.querySelector("summary");
    for (const dialog of dialogs) {
      if (dialog.open) {
        dialogOrigins.set(dialog, summary);
        dialog.close();
      }
    }
    document.querySelectorAll(".case-study[open]").forEach(panel => {
      if (panel !== details) panel.open = false;
    });
    details.open = true;
    document.body.style.overflow = "";
    summary?.focus({ preventScroll: true });
    details.scrollIntoView({ block: "start", behavior: "auto" });
  }
  document.querySelectorAll(".filter").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(x => {
      x.classList.toggle("active", x === b);
      x.setAttribute("aria-pressed", String(x === b));
    });
    document.querySelectorAll(".project").forEach(p => p.hidden = b.dataset.filter !== "all" && p.dataset.type !== b.dataset.filter);
  }, {
    signal
  }));
  const perms = {
    student: {
      allow: [0, 1],
      description: "Students can view public content and submit their own projects."
    },
    moderator: {
      allow: [0, 2],
      description: "Moderators can view public content and review project submissions."
    },
    admin: {
      allow: [0, 1, 2, 3],
      description: "Administrators can perform all four actions in this illustrative policy."
    }
  };
  const endpoints = [["GET", "/showcase"], ["POST", "/projects"], ["PATCH", "/moderation"], ["PUT", "/settings"]];
  function setRole(role) {
    let p = perms[role];
    document.querySelector("#roleInfo").textContent = p.description;
    document.querySelector("#requests").innerHTML = endpoints.map((e, i) => '<div class="request"><span class="method">' + e[0] + '</span><span>' + e[1] + '</span><span class="' + (p.allow.includes(i) ? "allow" : "deny") + '">' + (p.allow.includes(i) ? "200 OK" : "403 DENIED") + '</span></div>').join("");
    document.querySelector("#termCount").textContent = p.allow.length + "/4 allowed";
    document.querySelector("#codeLog").textContent = 'policy.evaluate({ role: "' + role + '" }); // ' + p.allow.length + ' allowed · ' + (4 - p.allow.length) + ' blocked';
  }
  document.querySelectorAll(".role").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".role").forEach(x => {
      x.classList.toggle("active", x === b);
      x.setAttribute("aria-pressed", String(x === b));
    });
    setRole(b.dataset.role);
  }, {
    signal
  }));
  setRole("student");
  const nav = [["Selected work", "#work"], ["System architecture", "#architecture"], ["Engineering lab", "#lab"], ["Recruiter snapshot", "@recruiter"], ["About & experience", "#about"], ["Contact", "#contact"], ...Object.entries(cases).map(([k, v]) => [v.title, k])];
  function renderCommands() {
    const q = cs.value.toLowerCase();
    const matches = nav.filter(n => n[0].toLowerCase().includes(q));
    document.querySelector("#commandItems").innerHTML = matches.map(([name, id]) => '<button class="command-item" data-id="' + id + '">' + name + '</button>').join("") || '<p>No matching sections.</p>';
    document.querySelectorAll(".command-item").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.id;
      if (id.startsWith("#")) {
        cmd.close();
        document.querySelector(id).scrollIntoView();
      } else if (id === "@recruiter") showDialog(recruiter);
      else showCase(id);
    }, {
      signal
    }));
  }
  function openCommand() {
    if (dialogs.some(dialog => dialog.open)) return;
    cs.value = "";
    renderCommands();
    showDialog(cmd);
    cs.focus();
  }
  document.querySelector("#command").addEventListener("click", openCommand, {
    signal
  });
  document.querySelector("#closeCommand").addEventListener("click", () => cmd.close(), {
    signal
  });
  cs.addEventListener("input", renderCommands, {
    signal
  });
  document.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCommand();
    }
  }, {
    signal
  });
  document.querySelector("#copyEmail").addEventListener("click", async () => {
    const status = document.querySelector("#copyStatus");
    try {
      await navigator.clipboard.writeText("laurenabigailparker@gmail.com");
      status.textContent = "Email address copied.";
    } catch {
      status.textContent = "laurenabigailparker@gmail.com";
    }
  }, {
    signal
  });
  function scrollProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.querySelector("#progress").style.width = (max > 0 ? window.scrollY / max * 100 : 0) + "%";
  }
  window.addEventListener("scroll", scrollProgress, {
    passive: true,
    signal
  });
  window.addEventListener("resize", scrollProgress, {
    signal
  });
  scrollProgress();
  const canvas = document.querySelector("#field"),
    ctx = canvas.getContext("2d"),
    reduce = matchMedia("(prefers-reduced-motion: reduce)"),
    pt = {
      x: 0,
      y: 0
    },
    panel = canvas.parentElement;
  let width = 1,
    height = 1,
    dpr = 1;
  function size() {
    const r = panel.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    width = r.width;
    height = r.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduce.matches || !animationFrame) draw(0);
  }
  const resizeObserver = new ResizeObserver(size);
  resizeObserver.observe(panel);
  panel.addEventListener("pointermove", e => {
    const r = panel.getBoundingClientRect();
    pt.x = (e.clientX - r.left) / r.width - .5;
    pt.y = (e.clientY - r.top) / r.height - .5;
  }, {
    signal
  });
  panel.addEventListener("pointerleave", () => {
    pt.x = pt.y = 0;
  }, {
    signal
  });
  const points = Array.from({
    length: 360
  }, (_, i) => {
    const a = i * 2.399963,
      y = 1 - 2 * i / 359,
      rr = Math.sqrt(1 - y * y);
    return [rr * Math.cos(a), y, rr * Math.sin(a)];
  });
  let last = 0;
  function draw(t) {
    ctx.clearRect(0, 0, width, height);
    const scale = Math.min(width, height) * .36,
      cx = width * .51,
      cy = height * .44,
      angle = t * .00025 + pt.x * .9,
      tilt = .32 + pt.y * .7,
      mapped = points.map(([x, y, z]) => {
        const xx = x * Math.cos(angle) + z * Math.sin(angle),
          zz = -x * Math.sin(angle) + z * Math.cos(angle),
          yy = y * Math.cos(tilt) - zz * Math.sin(tilt),
          depth = y * Math.sin(tilt) + zz * Math.cos(tilt);
        const p = 3 / (3 - depth);
        return {
          x: cx + xx * p * scale,
          y: cy + yy * p * scale,
          z: depth
        };
      });
    ctx.lineWidth = .55;
    for (let i = 0; i < mapped.length; i++) {
      for (const j of [i + 13, i + 21]) {
        if (j >= mapped.length) continue;
        const a = mapped[i],
          b = mapped[j],
          dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < scale * .38) {
          ctx.strokeStyle = 'rgba(224,177,189,' + (0.06 + Math.max(0, (a.z + b.z) * .10)) + ')';
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    for (const p of mapped) {
      const opacity = .18 + Math.max(0, p.z) * .7;
      ctx.fillStyle = 'rgba(245,201,190,' + opacity + ')';
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(.7, 1.1 + p.z * .65), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "#e0be9f55";
    ctx.setLineDash([4, 7]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, scale * 1.34, scale * .39, -.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#e8b5bd";
    ctx.font = "10px monospace";
  }
  let animationFrame = 0,
    modelVisible = false;
  function run(t) {
    animationFrame = 0;
    if (!modelVisible || document.hidden || reduce.matches) return;
    if (t - last > 30) {
      draw(t);
      last = t;
    }
    animationFrame = requestAnimationFrame(run);
  }
  function syncAnimation() {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
    if (modelVisible && !document.hidden && !reduce.matches) animationFrame = requestAnimationFrame(run);else if (modelVisible) draw(0);
  }
  size();
  draw(0);
  let intersectionObserver;
  if ("IntersectionObserver" in window) {
    intersectionObserver = new IntersectionObserver(entries => {
      modelVisible = entries.some(entry => entry.isIntersecting);
      syncAnimation();
    });
    intersectionObserver.observe(panel);
  } else {
    modelVisible = true;
    syncAnimation();
  }
  document.addEventListener("visibilitychange", syncAnimation, {
    signal
  });
  reduce.addEventListener("change", syncAnimation, {
    signal
  });
  const archData = {
    "showcase": {
      "title": "Student Showcase",
      "flow": "Public and admin-facing UI → existing application services → authorization checks → persistence.",
      "nodes": [["UI", "Next.js + React", "Public cohort/student pages and admin tools render accessible, responsive presentation and workflows."], ["Application", "REST / server logic", "Routes business requests through the existing LMS architecture; this diagram is conceptual, not a private endpoint map."], ["Authorization", "RBAC + consent", "Checks whether actions and visibility should be allowed. Client-side hiding is not the security boundary."], ["Persistence", "Prisma + MySQL", "Models and queries application data within the existing database and server-side constraints."]],
      "tradeoff": "Separate public visibility and administrative controls; preserve privacy and existing system behavior."
    },
    "invoice": {
      "title": "InvoiceFlow",
      "flow": "React dashboard → Express API → JWT authorization boundary → MongoDB invoice data.",
      "nodes": [["UI", "React + Recharts", "Collects input and renders invoice and analytics views. UI validation improves feedback but does not replace server validation."], ["API", "Node.js + Express", "Accepts request data, validates business inputs and exposes application workflows."], ["Authentication", "JWT", "Identifies authorized requests. Token validity and access policy belong at the protected API boundary."], ["Persistence", "MongoDB", "Stores invoice records persistently. Application validation and query behavior matter for consistent data."]],
      "tradeoff": "Separate UI and server responsibilities; use integer cents in the illustrative monetary validator below."
    },
    "clientflow": {
      "title": "ClientFlow CRM",
      "flow": "React interface → Supabase client/services → data access → PostgreSQL records.",
      "nodes": [["UI", "React + Recharts", "Displays clients, projects and analytics in a responsive admin dashboard."], ["Data integration", "Supabase", "Connects the frontend to backend data services for CRUD workflows."], ["Data access", "Authorization boundary", "Protected record workflows should be constrained to permitted users; conceptual boundary, not a claim about undisclosed rule configuration."], ["Persistence", "PostgreSQL", "Relational tables support client and project records and query-driven views."]],
      "tradeoff": "Use a managed backend for data workflows while preserving clear ownership of record access and UI states."
    },
    "warrior": {
      "title": "Warrior Dad Stories",
      "flow": "React site and admin UI → Supabase → PostgreSQL / content → separate payment and fulfillment integrations.",
      "nodes": [["UI", "React", "Public stories, newsletters, commerce and administration interfaces."], ["CMS", "Supabase authentication + data", "Secure authentication and content-management workflows support editing and publishing."], ["Persistence", "PostgreSQL", "Stores content and administrative data. The public site consumes published content."], ["Integrations", "Stripe + Printful", "Specialized services provide checkout and fulfillment capabilities; payment and fulfillment responsibilities stay separate."]],
      "tradeoff": "Integrate specialized services for commerce, while keeping editorial and product workflows independently manageable."
    }
  };
  let currentArch = "showcase";
  function renderArch(key, selected = 0) {
    const m = archData[key];
    currentArch = key;
    document.querySelectorAll(".arch-tab").forEach(b => {
      const active = b.dataset.arch === key;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    const container = document.querySelector("#archFlow");
    container.replaceChildren();
    m.nodes.forEach((n, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "arch-node" + (i === selected ? " active" : "");
      b.setAttribute("aria-pressed", String(i === selected));
      const small = document.createElement("small"),
        strong = document.createElement("strong");
      small.textContent = n[0];
      strong.textContent = n[1];
      b.append(small, strong);
      b.addEventListener("click", () => {
        renderArch(key, i);
        document.querySelectorAll(".arch-node")[i].focus();
      }, {
        signal
      });
      container.append(b);
    });
    const d = document.querySelector("#archDetail");
    d.replaceChildren();
    const label = document.createElement("p"),
      title = document.createElement("h3"),
      desc = document.createElement("p"),
      flow = document.createElement("p"),
      trade = document.createElement("p");
    label.className = "eyebrow";
    label.textContent = m.title;
    title.textContent = m.nodes[selected][1];
    desc.textContent = m.nodes[selected][2];
    flow.className = "arch-detail-flow";
    flow.textContent = m.flow;
    trade.className = "arch-tradeoff";
    trade.textContent = m.tradeoff;
    d.append(label, title, desc, flow, trade);
  }
  document.querySelectorAll(".arch-tab").forEach(b => b.addEventListener("click", () => renderArch(b.dataset.arch), {
    signal
  }));
  document.querySelector("#archCase").addEventListener("click", () => showCase(currentArch), {
    signal
  });
  renderArch("showcase");
  document.querySelectorAll("[data-recruiter]").forEach(b => b.addEventListener("click", () => showDialog(recruiter), {
    signal
  }));
  document.querySelector("#closeRecruiter").addEventListener("click", () => recruiter.close(), {
    signal
  });
  document.querySelectorAll("[data-recruiter-case]").forEach(b => b.addEventListener("click", () => {
    const key = b.dataset.recruiterCase;
    showCase(key);
  }, {
    signal
  }));
  const money = cents => new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(cents / 100);
  function updateInvoice() {
    const result = validateInvoice(document.querySelector("#invoiceItem").value, document.querySelector("#invoiceQty").value, document.querySelector("#invoicePrice").value);
    document.querySelector("#invoiceResponse").textContent = JSON.stringify(result, null, 2);
    const st = document.querySelector("#invoiceStatus");
    st.textContent = result.status === 200 ? "200 OK" : "422 INVALID";
    st.classList.toggle("invalid", result.status !== 200);
    document.querySelector("#invoiceTotal").textContent = result.status === 200 ? money(result.data.totalCents) : "—";
    return result;
  }
  document.querySelector("#invoiceForm").addEventListener("submit", e => {
    e.preventDefault();
    updateInvoice();
  }, {
    signal
  });
  document.querySelectorAll("#invoiceForm input").forEach(el => el.addEventListener("input", updateInvoice, {
    signal
  }));
  document.querySelector("#invoiceReset").addEventListener("click", () => {
    document.querySelector("#invoiceForm").reset();
    updateInvoice();
  }, {
    signal
  });
  document.querySelector("#invoiceCode").textContent = validateInvoice.toString();
  function runInvoiceTests() {
    const results = invoiceTests.map(([name, check]) => {
      let pass = false;
      try {
        pass = Boolean(check());
      } catch {}
      return {
        name,
        pass
      };
    });
    const target = document.querySelector("#testResults");
    target.replaceChildren();
    const count = document.createElement("strong");
    count.className = "test-count";
    count.textContent = results.filter(x => x.pass).length + "/" + results.length + " tests passed";
    target.append(count);
    results.forEach(r => {
      const el = document.createElement("div");
      el.className = "test-result";
      const name = document.createElement("span"),
        status = document.createElement("span");
      name.textContent = r.name;
      status.textContent = r.pass ? "PASS" : "FAIL";
      status.className = r.pass ? "test-pass" : "test-fail";
      el.append(name, status);
      target.append(el);
    });
    return results;
  }
  document.querySelector("#runTests").addEventListener("click", runInvoiceTests, {
    signal
  });
  updateInvoice();
  const previewData = {
    "warrior": {
      "src": "/portfolio/warrior-dad-stories.jpg",
      "alt": "Warrior Dad Stories project screenshot",
      "width": 1100,
      "height": 538
    },
    "invoice": {
      "src": "/portfolio/invoiceflow.jpg",
      "alt": "InvoiceFlow project screenshot",
      "width": 1200,
      "height": 585
    },
    "clientflow": {
      "src": "/portfolio/clientflow-crm.jpg",
      "alt": "ClientFlow CRM project screenshot",
      "width": 1100,
      "height": 536
    },
    "skycast": {
      "src": "/portfolio/skycast.jpg",
      "alt": "SkyCast project screenshot",
      "width": 1100,
      "height": 543
    },
    "budget": {
      "src": "/portfolio/budget-app.jpg",
      "alt": "Budget App project screenshot",
      "width": 1100,
      "height": 544
    },
    "pmp": {
      "src": "/portfolio/pmp-inc.jpg",
      "alt": "PMP Inc website preview",
      "width": 1024,
      "height": 1024
    },
    "gateway": {
      "src": "/portfolio/gateway-rock-design.jpg",
      "alt": "Gateway Rock Design website preview",
      "width": 1024,
      "height": 1024
    },
    "golden": {
      "src": "/portfolio/golden-life-adult-care.jpg",
      "alt": "Golden Life Adult Care project screenshot",
      "width": 1100,
      "height": 533
    },
    "towing": {
      "src": "/portfolio/mags-towing.jpg",
      "alt": "Mag's Towing project screenshot",
      "width": 1100,
      "height": 551
    },
    "wildlife": {
      "src": "/portfolio/native-wildlife-solutions.jpg",
      "alt": "Native Wildlife Solutions project screenshot",
      "width": 1100,
      "height": 545
    },
    "sully": {
      "src": "/portfolio/sullys-rodent-removal.jpg",
      "alt": "Sully's Rodent Removal project screenshot",
      "width": 1100,
      "height": 543
    }
  };
  let activePreview = null;
  function setPreviewZoom(zoom) {
    const stage = document.querySelector("#previewStage"),
      button = document.querySelector("#previewZoom");
    stage.classList.toggle("zoomed", zoom);
    button.setAttribute("aria-pressed", String(zoom));
    button.textContent = zoom ? "Fit screenshot" : "Zoom screenshot";
    if (!zoom) {
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
    }
  }
  function openPreview(key) {
    if (key === "showcase") {
      showCase(key);
      return;
    }
    const info = previewData[key],
      project = cases[key];
    if (!info || !project) return;
    activePreview = key;
    document.querySelector("#previewTitle").textContent = project.title;
    document.querySelector("#previewDescription").textContent = "Project screenshot. Open the live website for the complete experience when available.";
    const img = document.createElement("img");
    img.src = info.src;
    img.alt = info.alt;
    img.width = info.width;
    img.height = info.height;
    img.decoding = "async";
    document.querySelector("#previewImageContainer").replaceChildren(img);
    img.addEventListener("click", () => setPreviewZoom(!document.querySelector("#previewStage").classList.contains("zoomed")), {
      signal
    });
    const live = document.querySelector("#previewLive");
    live.hidden = !project.url;
    if (project.url) live.href = project.url;else live.removeAttribute("href");
    setPreviewZoom(false);
    showDialog(previewDialog);
  }
  document.querySelectorAll("[data-preview]").forEach(button => button.addEventListener("click", () => openPreview(button.dataset.preview), {
    signal
  }));
  document.querySelector("#closePreview").addEventListener("click", () => previewDialog.close(), {
    signal
  });
  document.querySelector("#previewZoom").addEventListener("click", () => setPreviewZoom(!document.querySelector("#previewStage").classList.contains("zoomed")), {
    signal
  });
  document.querySelector("#previewCase").addEventListener("click", () => {
    if (activePreview) {
      const key = activePreview;
      showCase(key);
    }
  }, {
    signal
  });
  return () => {
    controller.abort();
    resizeObserver.disconnect();
    intersectionObserver?.disconnect();
    if (animationFrame) cancelAnimationFrame(animationFrame);
    for (const dialog of dialogs) if (dialog.open) dialog.close();
    document.body.style.overflow = "";
  };
}
