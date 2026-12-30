    /* ============================================================
       CONFIGURACIÓN RÁPIDA
       ============================================================ */
    const INVITE_CONFIG = {
      eventName: "Baby Shower de Aram Samuel",
      eventLocation: "Salón Primavera Terraza & Jardín, Calle San Juan, 38024 Celaya, Gto.",
      // Sábado 16 de enero de 2027, 4:00 PM hora centro de México (UTC-6)
      eventStartISO: "2027-01-16T16:00:00-06:00"
    };

    /* --- CONFETI PASTEL EN LA PALETA --- */
    const confettiCanvas = document.getElementById("confetti-canvas");
    const ctx = confettiCanvas.getContext("2d");
    let particles = [];
    let animId = null;
    const palette = ["#8FA88B", "#70889B", "#BDD5E5", "#CBB9A8", "#9E8676", "#EFE6D9"];

    function resizeCanvas() {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    function launchConfetti(count = 72, originX = window.innerWidth / 2, originY = window.innerHeight * 0.5) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      for (let i = 0; i < count; i++) {
        // Brote alegre en abanico hacia arriba desde el huevito
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = 4.2 + Math.random() * 6.8;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          size: 5 + Math.random() * 6,
          color: palette[Math.floor(Math.random() * palette.length)],
          rotation: Math.random() * 360,
          vRot: (Math.random() - 0.5) * 11,
          life: 1,
          shape: Math.random() > 0.42 ? "circle" : "rect"
        });
      }
      if (!animId) animateConfetti();
    }

    function animateConfetti() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      particles = particles.filter((p) => p.life > 0.02);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15;
        p.vx *= 0.992;
        p.rotation += p.vRot;
        p.life -= 0.011;

        ctx.save();
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;

        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        animId = requestAnimationFrame(animateConfetti);
      } else {
        animId = null;
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      }
    }

    /* --- APERTURA DEL HUEVITO + ACOMODO DE LETRAS --- */
    const overlay = document.getElementById("intro-overlay");
    const inviteShell = document.getElementById("invite-shell");
    const openEggBtn = document.getElementById("open-egg-btn");
    const openCtaBtn = document.getElementById("open-cta-btn");
    const introSubtitle = document.getElementById("intro-subtitle");
    const replayBtn = document.getElementById("replay-intro-btn");
    let isOpening = false;

    function openInvitation() {
      if (isOpening) return;
      isOpening = true;

      // Confeti saliendo exactamente desde el borde del huevito
      const rect = openEggBtn.getBoundingClientRect();
      launchConfetti(82, rect.left + rect.width / 2, rect.top + rect.height * 0.56);

      openEggBtn.classList.add("is-hatching");
      openCtaBtn.classList.add("is-fading");

      // Mensaje tierno mientras el dino saluda
      introSubtitle.style.opacity = "0";
      setTimeout(() => {
        introSubtitle.textContent = "¡Qué alegría compartir este momento contigo!";
        introSubtitle.style.opacity = "1";
      }, 280);

      // Espera 1.85s para que se aprecie completo el dino saliendo del huevo y saludando
      setTimeout(() => {
        overlay.classList.add("is-hidden");
        document.body.classList.remove("is-locked");

        // Inicia la entrada y acomodo de las letras justo cuando aparece la tarjeta
        setTimeout(() => {
          inviteShell.classList.add("is-opened");
        }, 120);

        isOpening = false;
      }, 1850);
    }

    openEggBtn.addEventListener("click", openInvitation);
    openCtaBtn.addEventListener("click", openInvitation);

    replayBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      inviteShell.classList.remove("is-opened");
      openEggBtn.classList.remove("is-hatching");
      openCtaBtn.classList.remove("is-fading");
      introSubtitle.textContent = "Con mucho amor preparamos esta sorpresa para ti";
      overlay.classList.remove("is-hidden");
      document.body.classList.add("is-locked");
    });

    /* --- ANIMACIONES AL HACER SCROLL --- */
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    /* --- CUENTA REGRESIVA EN VIVO (16 DE ENERO 2027) --- */
    const targetDate = new Date(INVITE_CONFIG.eventStartISO).getTime();
    const cdDays = document.getElementById("cd-days");
    const cdHours = document.getElementById("cd-hours");
    const cdMins = document.getElementById("cd-mins");
    const cdSecs = document.getElementById("cd-secs");
    const cdLabel = document.getElementById("countdown-label");
    const cdGrid = document.getElementById("countdown-grid");

    function updateCountdown() {
      const diff = targetDate - Date.now();
      if (diff <= 0) {
        cdLabel.textContent = "¡Hoy celebramos la llegada de Aram Samuel!";
        cdGrid.style.display = "none";
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      cdDays.textContent = String(d).padStart(2, "0");
      cdHours.textContent = String(h).padStart(2, "0");
      cdMins.textContent = String(m).padStart(2, "0");
      cdSecs.textContent = String(s).padStart(2, "0");
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    /* --- GUARDAR EN CALENDARIO (.ICS) --- */
    document.getElementById("add-calendar-btn")?.addEventListener("click", () => {
      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Baby Shower Samuel//ES",
        "BEGIN:VEVENT",
        "UID:samuel-baby-shower-20270116@invitacion",
        "DTSTAMP:20261228T043000Z",
        "DTSTART:20270116T210000Z",
        "DTEND:20270117T013000Z",
        `SUMMARY:${INVITE_CONFIG.eventName}`,
        `LOCATION:${INVITE_CONFIG.eventLocation}`,
        "DESCRIPTION:¡Te esperamos para celebrar juntos la llegada de Aram Samuel! Comida/taquiza de 4:00 a 6:00 PM y dinámicas a las 6:30 PM.",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "baby-shower-samuel-2027.ics";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });

/* --- CANCIÓN DE CUNA (archivo musica.mp3) --- */
(() => {
  const btn = document.getElementById("music-btn");
  const song = new Audio("musica.mp3");
  song.loop = true;
  song.volume = 0.6; // 0 a 1
  let muted = false;

  const play = () => { if (!muted) song.play().catch(() => {}); };
  function start() {
    btn.hidden = false;
    play();
  }
  document.getElementById("open-egg-btn").addEventListener("click", start);
  document.getElementById("open-cta-btn").addEventListener("click", start);
  btn.addEventListener("click", () => {
    muted = !muted;
    muted ? song.pause() : play();
    btn.textContent = muted ? "♪ Activar música" : "♪ Silenciar";
  });
  document.addEventListener("visibilitychange", () => {
    if (!btn.hidden) document.hidden ? song.pause() : play();
  });
})();

/* --- GALERÍA: la foto del centro crece y su punto es un corazón --- */
(() => {
  const track = document.getElementById("gallery-track");
  const dots = document.getElementById("gallery-dots");
  const slides = [...track.children];
  let current = 0;

  const offset = (el) => {
    const t = track.getBoundingClientRect(), r = el.getBoundingClientRect();
    return r.left + r.width / 2 - (t.left + t.width / 2);
  };
  slides.forEach((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `Ver foto ${i + 1}`);
    b.addEventListener("click", () => track.scrollBy({ left: offset(s), behavior: "smooth" }));
    dots.appendChild(b);
  });
  function mark() {
    slides.forEach((s, i) => {
      if (Math.abs(offset(s)) < Math.abs(offset(slides[current]))) current = i;
    });
    slides.forEach((s, i) => s.classList.toggle("on", i === current));
    [...dots.children].forEach((d, i) => d.classList.toggle("on", i === current));
  }
  track.addEventListener("scroll", mark, { passive: true });
  mark();
})();
