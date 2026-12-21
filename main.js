(function () {
  "use strict";

  var data = window.PORTFOLIO || {};
  var $ = function (id) { return document.getElementById(id); };

  // Cria um elemento com texto seguro (sem innerHTML para conteúdo do usuário).
  function el(tag, opts, children) {
    var node = document.createElement(tag);
    opts = opts || {};
    if (opts.className) node.className = opts.className;
    if (opts.text != null) node.textContent = opts.text;
    if (opts.attrs) {
      Object.keys(opts.attrs).forEach(function (k) { node.setAttribute(k, opts.attrs[k]); });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function safeUrl(url) {
    return /^(https?:|mailto:|assets\/|\.\/)/i.test(url || "") ? url : "";
  }

  var ICONS = {
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/></svg>',
    external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  };

  function iconLink(kind, href, label, withText) {
    var a = el("a", {
      className: withText ? "btn" : "icon-btn",
      attrs: { href: href, target: href.indexOf("mailto:") === 0 ? "_self" : "_blank", rel: "noopener noreferrer", "aria-label": label },
    });
    a.innerHTML = ICONS[kind]; // ícones são constantes internas, não conteúdo do usuário
    if (withText) a.appendChild(el("span", { text: label }));
    return a;
  }

  function contactEntries() {
    var c = data.contact || {};
    var list = [];
    if (c.email) list.push(["email", "mailto:" + c.email, "E-mail"]);
    if (safeUrl(c.linkedin)) list.push(["linkedin", c.linkedin, "LinkedIn"]);
    if (safeUrl(c.github)) list.push(["github", c.github, "GitHub"]);
    if (c.whatsapp) list.push(["whatsapp", "https://wa.me/" + String(c.whatsapp).replace(/\D/g, ""), "WhatsApp"]);
    return list;
  }

  function initials(name) {
    return (name || "")
      .split(/\s+/).filter(Boolean).slice(0, 2)
      .map(function (p) { return p[0].toUpperCase(); }).join("");
  }

  // ---------- Hero ----------
  var firstName = (data.name || "").split(" ")[0];
  $("logo").textContent = initials(data.name) || "Portfólio";
  $("hero-name").textContent = data.name || "";
  $("hero-role").textContent = data.role || "";
  $("hero-tagline").textContent = data.tagline || "";
  $("hero-location").textContent = data.location ? "📍 " + data.location : "";
  $("footer-name").textContent = data.name || "";
  $("year").textContent = new Date().getFullYear();
  if (data.name) document.title = data.name + " | " + (data.role || "Portfólio");

  var avatar = $("avatar");
  if (safeUrl(data.photo)) {
    avatar.appendChild(el("img", { attrs: { src: data.photo, alt: "Foto de " + firstName, width: "320", height: "320" } }));
    avatar.removeAttribute("aria-hidden");
  } else {
    avatar.appendChild(el("span", { text: initials(data.name) }));
  }

  if (safeUrl(data.resume)) {
    var rb = $("resume-btn");
    rb.href = data.resume;
    rb.hidden = false;
  }

  var socials = $("hero-socials");
  contactEntries().forEach(function (e) {
    socials.appendChild(el("li", {}, [iconLink(e[0], e[1], e[2], false)]));
  });

  // ---------- Sobre ----------
  (data.about || []).forEach(function (p) { $("about").appendChild(el("p", { text: p })); });

  // ---------- Habilidades ----------
  (data.skills || []).forEach(function (g) {
    $("skills").appendChild(
      el("div", { className: "card skill reveal" }, [
        el("h3", { text: g.group }),
        el("ul", { className: "tags" }, (g.items || []).map(function (s) { return el("li", { text: s }); })),
      ])
    );
  });

  // ---------- Projetos ----------
  (data.projects || []).forEach(function (p) {
    var links = el("div", { className: "project__links" });
    if (safeUrl(p.repo)) links.appendChild(iconLink("github", p.repo, "Código", true));
    if (safeUrl(p.demo)) links.appendChild(iconLink("external", p.demo, "Ver online", true));
    $("projects").appendChild(
      el("article", { className: "card project reveal" }, [
        el("h3", { text: p.title }),
        el("p", { text: p.description }),
        el("ul", { className: "tags" }, (p.tags || []).map(function (t) { return el("li", { text: t }); })),
        links.childNodes.length ? links : null,
      ])
    );
  });

  // ---------- Experiência e formação ----------
  function timeline(target, items, map) {
    if (!items || !items.length) { target.hidden = true; return; }
    items.forEach(function (it) {
      var m = map(it);
      target.appendChild(
        el("li", { className: "timeline__item reveal" }, [
          el("span", { className: "timeline__period", text: m.period }),
          el("h3", { text: m.title }),
          el("p", { className: "timeline__org", text: m.org }),
          m.desc ? el("p", { text: m.desc }) : null,
        ])
      );
    });
  }
  timeline($("experience"), data.experience, function (e) {
    return { period: e.period, title: e.role, org: e.company, desc: e.description };
  });
  timeline($("education"), data.education, function (e) {
    return { period: e.period, title: e.course, org: e.school, desc: e.description };
  });

  // ---------- Contato ----------
  var cl = $("contact-links");
  contactEntries().forEach(function (e) { cl.appendChild(iconLink(e[0], e[1], e[2], true)); });

  // ---------- Tema ----------
  $("theme-toggle").addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  // ---------- Menu mobile ----------
  var menuBtn = $("menu-toggle");
  var navLinks = $("nav-links");
  function setMenu(open) {
    navLinks.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  menuBtn.addEventListener("click", function () { setMenu(!navLinks.classList.contains("is-open")); });
  navLinks.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });

  // ---------- Animações de entrada ----------
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add("is-visible"); });
  }
})();
