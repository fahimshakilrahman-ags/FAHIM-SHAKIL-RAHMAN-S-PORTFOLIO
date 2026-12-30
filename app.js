/* Rendering logic. Edit personal information in content.js, not here. */
(() => {
  const d = window.PORTFOLIO;
  if (!d) return;
  const $ = (id) => document.getElementById(id);
  const safe = (s="") => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const valid = (s="") => s && !String(s).includes("[YOUR-") && !String(s).includes("[ADD-") && !String(s).includes("[YOUTUBE_");
  const link = (url) => valid(url) ? url : "#";
  const setText = (id, value) => { if ($(id)) $(id).textContent = value || ""; };

  document.title = d.site.title;
  const cvLink = $("cv-download");
  if (cvLink && d.site.cvFile) cvLink.href = d.site.cvFile;
  setText("hero-eyebrow", d.profile.eyebrow);
  $("hero-headline").innerHTML = d.profile.headline;
  setText("hero-name", "Agriculturalist · B.Sc. Agricultural Science Undergraduate");
  setText("brand-name", d.profile.name);
  setText("hero-intro", d.profile.intro);
  $("about-copy").innerHTML = d.profile.about.map(p => `<p>${safe(p)}</p>`).join("");
  setText("profile-degree", `${d.education[0].qualification} in ${d.education[0].field}`);
  setText("profile-university", `${d.profile.university} · ${d.profile.department}`);
  setText("profile-result", d.profile.academicResult);
  setText("profile-result-note", d.profile.resultNote);
  setText("profile-location", d.profile.location);
  $("focus-tags").innerHTML = d.profile.focus.map(x => `<span class="tag">${safe(x)}</span>`).join("");
  $("ticker-items").innerHTML = [...d.profile.focus, "Research", "Food systems"].map(x => `<span>${safe(x.toUpperCase())}</span>`).join("");

  $("education-list").innerHTML = d.education.map(e => `<article class="education-item">
    <div class="edu-period">${safe(e.period)}</div><div><h3>${safe(e.qualification)}</h3><div class="edu-field">${safe(e.field)}</div><p><strong>${safe(e.institution)}</strong> · ${safe(e.detail)}</p>
    ${e.coursework ? `<p><b>Selected coursework:</b> ${e.coursework.map(safe).join(" · ")}</p>` : ""}</div>
    <div class="edu-result">${safe(e.result || "")}<small>${safe(e.resultLabel || "")}</small></div></article>`).join("");

  $("project-grid").innerHTML = d.projects.map((p,i) => `<article class="project-card"><span class="project-num">0${i+1} / ${safe(p.type)}</span><h3>${safe(p.title)}</h3><p>${safe(p.summary)}</p><div class="project-tags">${(p.tags||[]).map(t=>`<span>${safe(t)}</span>`).join("")}</div></article>`).join("");
  $("publication-list").innerHTML = d.publications.map(p => `<li>${safe(p)}</li>`).join("");
  $("awards-list").innerHTML = d.awards.map(a => `<div class="award-item">${safe(a)}</div>`).join("");

  $("skills-grid").innerHTML = d.skills.map(s => `<article class="skill-card"><h3>${safe(s.category)}</h3><div class="tag-list">${s.items.map(x=>`<span class="tag">${safe(x)}</span>`).join("")}</div></article>`).join("");
  $("language-list").innerHTML = d.languages.map(l => `<span class="language">${safe(l.name)}<b>${safe(l.level)}</b></span>`).join("");

  $("experience-list").innerHTML = d.experience.map(e => `<article class="timeline-item"><div class="timeline-period">${safe(e.period)}<br>${safe(e.place)}</div><div><h3>${safe(e.role)}</h3><div class="timeline-org">${safe(e.organization)}</div><p>${safe(e.description)}</p></div></article>`).join("");

  $("cert-grid").innerHTML = d.certifications.map(c => `<article class="cert-item"><div class="cert-icon" aria-hidden="true">✳</div><div><h3>${safe(c.name)}</h3><p>${safe(c.issuer)} · ${safe(c.year)}</p><p class="cert-type">${safe(c.type)}</p></div></article>`).join("");

  $("gallery-grid").innerHTML = d.gallery.map(g => {
    const hasImage = valid(g.image) && !g.image.includes("[");
    const visual = hasImage ? `<img src="${safe(g.image)}" alt="${safe(g.alt)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'gallery-placeholder',innerHTML:'<div><span>✳</span><p>Image not found — add your file in /assets</p></div>'}))">` : `<div class="gallery-placeholder"><div><span>✳</span><p>${safe(g.note || "Add an image file in /assets and update content.js.")}</p></div></div>`;
    return `<article class="gallery-card">${visual}<div class="gallery-caption"><strong>${safe(g.title)}</strong><span>${safe(g.category)}</span></div></article>`;
  }).join("");

  $("video-grid").innerHTML = d.videos.filter(v => valid(v.youtubeId)).map(v => `<article class="video-card"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtubeId)}" title="${safe(v.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><p>${safe(v.title)} — ${safe(v.description)}</p></article>`).join("") || `<div class="gallery-placeholder"><div><span>▶</span><p>Video slot ready. Add a YouTube video ID in content.js.</p></div></div>`;

  const c = d.contact;
  $("email-cta").href = `mailto:${c.personalEmail}`;
  const rows = [
    ["Personal email", `<a href="mailto:${safe(c.personalEmail)}">${safe(c.personalEmail)}</a>`],
    ["Institutional email", `<a href="mailto:${safe(c.institutionalEmail)}">${safe(c.institutionalEmail)}</a>`],
    ...(c.phone ? [["Phone", `<a href="tel:${safe(c.phone.replace(/\s/g,''))}">${safe(c.phone)}</a>`]] : []),
    ["WhatsApp", `<a href="https://wa.me/${safe(c.whatsappNumber)}" target="_blank" rel="noopener">Message on WhatsApp ↗</a>`],
    ["Postal address", `<p>${safe(c.postalAddress)}</p>`],
    ["University", `<p>${safe(c.universityAddress)}</p>`]
  ];
  $("contact-details").innerHTML = rows.map(([label,value])=>`<div class="contact-line"><span>${label}</span>${value}</div>`).join("");
  const socialNames = {facebook:"Facebook",linkedin:"LinkedIn",orcid:"ORCID",researchgate:"ResearchGate",github:"GitHub"};
  $("social-links").innerHTML = Object.entries(c.links).map(([k,v]) => `<a href="${safe(link(v))}" ${valid(v)?'target="_blank" rel="noopener"':'aria-label="'+socialNames[k]+' URL placeholder — edit content.js"'}>${socialNames[k]} ↗</a>`).join("");

  const publicUrl = d.site.publicUrl;
  const qrTarget = valid(publicUrl) && !publicUrl.includes("[YOUR-") ? publicUrl : window.location.href;
  const qrBox = $("portfolio-qr");
  const drawQR = () => {
    if (window.QRCode) {
      new QRCode(qrBox, {text: qrTarget, width:150, height:150, colorDark:"#142d24", colorLight:"#fffdf7", correctLevel:QRCode.CorrectLevel.H});
      const wait = setInterval(() => {
        const img = qrBox.querySelector("img");
        const canvas = qrBox.querySelector("canvas");
        if (img && img.src) { $("qr-download").href = img.src; clearInterval(wait); }
        else if (canvas) { $("qr-download").href = canvas.toDataURL("image/png"); clearInterval(wait); }
      }, 150);
      setTimeout(()=>clearInterval(wait),3000);
    } else {
      qrBox.innerHTML = `<p style="font-size:10px;color:#65745e">QR library did not load. Check your internet connection.</p>`;
    }
  };
  if (window.QRCode) drawQR(); else window.addEventListener("load", drawQR, {once:true});
  setText("qr-caption", valid(publicUrl) && !publicUrl.includes("[YOUR-") ? "Scan to open the live portfolio." : "Preview QR uses this page address. Set the public URL in content.js after publishing.");

  setText("year", new Date().getFullYear());
  const toggle = document.querySelector(".menu-toggle"), nav = $("primary-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false");
  }));

  // Site-wide pointer-responsive motion. Desktop fine pointers only.
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = document.querySelector(".hero");
  const heroArt = document.querySelector(".hero-art");
  const researcher = document.querySelector(".researcher-animation");
  if (finePointer && !reduceMotion) {
    const tiltSelector = ".project-card, .skill-card, .cert-item, .gallery-card, .profile-card, .qr-panel, .education-item, .timeline-item, .award-item";
    const tiltItems = [...document.querySelectorAll(tiltSelector)];
    tiltItems.forEach(item => item.classList.add("pointer-tilt"));
    let frame = 0, lastX = 0, lastY = 0;
    document.addEventListener("pointermove", event => {
      lastX = event.clientX; lastY = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const x = lastX / window.innerWidth;
        const y = lastY / window.innerHeight;
        document.documentElement.style.setProperty("--pointer-x", (x * 100).toFixed(2) + "%");
        document.documentElement.style.setProperty("--pointer-y", (y * 100).toFixed(2) + "%");
        if (hero && heroArt) {
          const rect = hero.getBoundingClientRect();
          const hx = (lastX - rect.left) / rect.width - .5;
          const hy = (lastY - rect.top) / rect.height - .5;
          hero.style.setProperty("--hero-shift-x", (hx * 16).toFixed(2) + "px");
          hero.style.setProperty("--hero-shift-y", (hy * 12).toFixed(2) + "px");
          const ar = heroArt.getBoundingClientRect();
          const ax = (lastX - ar.left) / ar.width - .5;
          const ay = (lastY - ar.top) / ar.height - .5;
          heroArt.style.setProperty("--art-rotate-y", (ax * 5).toFixed(2) + "deg");
          heroArt.style.setProperty("--art-rotate-x", (-ay * 3).toFixed(2) + "deg");
          if (researcher) {
            researcher.style.setProperty("--researcher-rotate-y", (ax * 7).toFixed(2) + "deg");
            researcher.style.setProperty("--researcher-rotate-x", (-ay * 4).toFixed(2) + "deg");
          }
        }
        const hovered = document.elementFromPoint(lastX, lastY)?.closest(".pointer-tilt");
        tiltItems.forEach(item => {
          if (item !== hovered) {
            item.style.setProperty("--tilt-x", "0deg");
            item.style.setProperty("--tilt-y", "0deg");
          }
        });
        if (hovered) {
          const r = hovered.getBoundingClientRect();
          const px = (lastX - r.left) / r.width - .5;
          const py = (lastY - r.top) / r.height - .5;
          hovered.style.setProperty("--tilt-x", (-py * 5).toFixed(2) + "deg");
          hovered.style.setProperty("--tilt-y", (px * 6).toFixed(2) + "deg");
        }
      });
    }, {passive:true});
    document.addEventListener("pointerleave", () => {
      document.documentElement.style.setProperty("--pointer-x", "50%");
      document.documentElement.style.setProperty("--pointer-y", "30%");
    });
    window.addEventListener("blur", () => {
      document.documentElement.style.setProperty("--pointer-x", "50%");
      document.documentElement.style.setProperty("--pointer-y", "30%");
    });
    document.addEventListener("pointerout", event => {
      if (!event.relatedTarget) {
        tiltItems.forEach(item => {
          item.style.setProperty("--tilt-x", "0deg");
          item.style.setProperty("--tilt-y", "0deg");
        });
      }
    });
  }

  // Reveal content as the visitor moves through the portfolio.
  if (!reduceMotion && "IntersectionObserver" in window) {
    const sections=[...document.querySelectorAll("main > .section, main > .contact-section")];
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}
      });
    },{threshold:.12});
    sections.forEach(section=>{section.classList.add("reveal-ready");observer.observe(section);});
  }

})();
