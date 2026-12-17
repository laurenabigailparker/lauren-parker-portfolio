import { validateInvoice, invoiceTests } from "./invoice-validation.mjs";
import { cases } from "./project-cases";
export function mountPortfolio() {
  const controller = new AbortController();
  const signal = controller.signal;
  const cmd = document.querySelector("#commandDialog"),
    cs = document.querySelector("#commandSearch"),
    recruiter = document.querySelector("#recruiterDialog");
  const dialogs = [cmd, recruiter],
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
  document.querySelector(".testimonial-project")?.addEventListener("click", event => {
    event.preventDefault();
    showCase("warrior");
  }, { signal });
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
  const commandGroups = [
    {
      name: "Sections",
      items: [
        { name: "Selected work", id: "#work", hint: "Projects" },
        { name: "System architecture", id: "#architecture", hint: "Systems" },
        { name: "Engineering lab", id: "#lab", hint: "Demos" },
        { name: "Recruiter snapshot", id: "@recruiter", hint: "Résumé" },
        { name: "About & experience", id: "#about", hint: "About" },
        { name: "Client feedback", id: "#reviews", hint: "Testimonial" },
        { name: "Contact", id: "#contact", hint: "Connect" }
      ]
    },
    {
      name: "Projects",
      items: Object.entries(cases).map(([id, value]) => ({
        id,
        name: value.title,
        hint: "Case study",
        search: value.label + " " + value.stack
      }))
    }
  ];
  const commandItems = document.querySelector("#commandItems");
  const commandEmpty = document.querySelector("#commandEmpty");
  let commandOptions = [];
  let commandIndex = -1;

  function selectCommand(index, scroll = false) {
    if (!commandOptions.length) {
      commandIndex = -1;
      cs.removeAttribute("aria-activedescendant");
      return;
    }
    commandIndex = (index + commandOptions.length) % commandOptions.length;
    commandOptions.forEach((option, i) => {
      option.setAttribute("aria-selected", String(i === commandIndex));
    });
    const selected = commandOptions[commandIndex];
    cs.setAttribute("aria-activedescendant", selected.id);
    if (scroll) selected.scrollIntoView({ block: "nearest", behavior: "instant" });
  }

  function renderCommands() {
    const query = cs.value.trim().toLowerCase();
    commandItems.replaceChildren();
    commandOptions = [];
    for (const group of commandGroups) {
      const matches = group.items.filter(item =>
        query.split(/\s+/).every(word =>
          (item.name + " " + item.hint + " " + (item.search || "")).toLowerCase().includes(word)
        )
      );
      if (!matches.length) continue;
      const section = document.createElement("div");
      section.className = "command-group";
      section.setAttribute("role", "group");
      section.setAttribute("aria-label", group.name);
      const heading = document.createElement("div");
      heading.className = "command-group-title";
      heading.textContent = group.name;
      heading.setAttribute("aria-hidden", "true");
      section.append(heading);
      for (const item of matches) {
        const option = document.createElement("button");
        option.type = "button";
        option.tabIndex = -1;
        option.className = "command-item";
        option.id = "command-option-" + commandOptions.length;
        option.dataset.id = item.id;
        option.setAttribute("role", "option");
        const name = document.createElement("span");
        name.className = "command-name";
        name.textContent = item.name;
        const hint = document.createElement("span");
        hint.className = "command-hint";
        hint.textContent = item.hint;
        option.append(name, hint);
        commandOptions.push(option);
        section.append(option);
      }
      commandItems.append(section);
    }
    commandEmpty.hidden = commandOptions.length > 0;
    commandItems.hidden = commandOptions.length === 0;
    selectCommand(0);
    commandItems.scrollTop = 0;
  }

  function activateCommand(id) {
    if (id.startsWith("#")) {
      const section = document.querySelector(id);
      if (!section) return;
      section.setAttribute("tabindex", "-1");
      dialogOrigins.set(cmd, section);
      cmd.close();
      document.body.style.overflow = "";
      section.focus({ preventScroll: true });
      section.scrollIntoView({ block: "start" });
    } else if (id === "@recruiter") {
      showDialog(recruiter);
    } else {
      showCase(id);
    }
  }

  function openCommand() {
    if (dialogs.some(dialog => dialog.open)) return;
    cs.value = "";
    renderCommands();
    showDialog(cmd);
    cs.setAttribute("aria-expanded", "true");
    cs.focus();
  }
  document.querySelector("#commandShortcut").textContent =
    /Mac|iPhone|iPad/i.test(navigator.platform) ? "⌘ K" : "Ctrl K";
  document.querySelector("#command").addEventListener("click", openCommand, { signal });
  document.querySelector("#closeCommand").addEventListener("click", () => cmd.close(), { signal });
  cmd.addEventListener("close", () => {
    cs.setAttribute("aria-expanded", "false");
    cs.removeAttribute("aria-activedescendant");
  }, { signal });
  cs.addEventListener("input", renderCommands, { signal });
  commandItems.addEventListener("click", event => {
    const option = event.target.closest(".command-item");
    if (option) activateCommand(option.dataset.id);
  }, { signal });
  commandItems.addEventListener("pointermove", event => {
    const option = event.target.closest(".command-item");
    const index = commandOptions.indexOf(option);
    if (index >= 0 && index !== commandIndex) selectCommand(index);
  }, { signal });
  cs.addEventListener("keydown", event => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      selectCommand(commandIndex + (event.key === "ArrowDown" ? 1 : -1), true);
    } else if (event.key === "Enter" && commandIndex >= 0) {
      event.preventDefault();
      activateCommand(commandOptions[commandIndex].dataset.id);
    }
  }, { signal });
  document.addEventListener("keydown", event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (cmd.open) cmd.close();
      else openCommand();
    }
  }, { signal });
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
  return () => {
    controller.abort();
    resizeObserver.disconnect();
    intersectionObserver?.disconnect();
    if (animationFrame) cancelAnimationFrame(animationFrame);
    for (const dialog of dialogs) if (dialog.open) dialog.close();
    document.body.style.overflow = "";
  };
}
