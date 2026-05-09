const navToggle = document.getElementById("nav-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = document.getElementById("submit-button");

navToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  navToggle.setAttribute(
    "aria-expanded",
    mobileMenu.classList.contains("active"),
  );
});

const fields = {
  nome: document.getElementById("nome"),
  email: document.getElementById("email"),
  mensagem: document.getElementById("mensagem"),
};

const errors = {
  nome: document.getElementById("error-nome"),
  email: document.getElementById("error-email"),
  mensagem: document.getElementById("error-mensagem"),
};

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function clearErrors() {
  Object.values(errors).forEach((field) => {
    field.textContent = "";
  });
}

function setFormState(message, color) {
  formStatus.textContent = message;
  formStatus.style.color = color;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  setFormState("", "");

  let valid = true;
  if (!fields.nome.value.trim()) {
    errors.nome.textContent = "Por favor, informe o nome completo.";
    valid = false;
  }

  if (!validateEmail(fields.email.value.trim())) {
    errors.email.textContent = "Digite um email válido.";
    valid = false;
  }

  if (!fields.mensagem.value.trim()) {
    errors.mensagem.textContent = "Descreva o projeto ou o briefing desejado.";
    valid = false;
  }

  if (!valid) {
    setFormState("Corrija os campos em destaque para continuar.", "#f6b27b");
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Enviando...";
  setFormState(
    "Aguarde um momento enquanto processamos sua mensagem.",
    "#b8ae98",
  );

  window.setTimeout(() => {
    submitButton.disabled = false;
    submitButton.textContent = "Enviar mensagem";
    contactForm.reset();
    setFormState(
      "Mensagem enviada com sucesso. Retornaremos em até 24h.",
      "#c5a059",
    );
  }, 1500);
});

const revealSections = document.querySelectorAll(
  "section, .testimonial-card, .process-card, .portfolio-card, .about-frame",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.transform = "none";
          entry.target.style.opacity = "1";
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  revealSections.forEach((section, index) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(28px)";
    section.style.transition = "opacity 650ms ease, transform 650ms ease";
    section.style.transitionDelay = `${index * 80}ms`;
    revealObserver.observe(section);
  });
}

/* ===== BUILD SEQUENCE SETUP ===== */
function setupBuildSequence() {
  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  const section = document.getElementById("build-sequence");
  const video = document.getElementById("buildVideo");
  const buildBlocks = document.querySelectorAll(".build-block");

  // Safety checks
  if (!section || !video || buildBlocks.length === 0) {
    console.warn(
      "[Build Sequence] Elementos não encontrados. Abortando setup.",
    );
    return;
  }

  // Wait for video metadata to load
  const setupTimeline = () => {
    if (!video.duration || video.duration === Infinity) {
      // Metadata not loaded yet, retry
      video.addEventListener("loadedmetadata", setupTimeline, { once: true });
      return;
    }

    const videoDuration = video.duration;

    // Main ScrollTrigger timeline for video control
    const videoTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "center center",
        end: `+=${window.innerHeight * 3}`,
        scrub: 1,
        pin: ".build-sequence__viewport",
        pinSpacing: true,
        markers: false, // Set to true for debugging
        onUpdate: (self) => {
          // Inverse playback: scroll DOWN = video goes from END to START
          // scroll UP = video goes from START to END
          const progress = 1 - self.progress;
          video.currentTime = progress * videoDuration;
        },
        onLeave: () => {
          // Ensure video is at the beginning when leaving (inverted = at the start after full scroll)
          video.currentTime = 0;
        },
        onLeaveBack: () => {
          // Ensure video is at the end when scrolling back (inverted = at the end)
          video.currentTime = videoDuration;
        },
      },
    });

    // Animate blocks with entrance/exit at specific points
    const blockStartTime = 0.1;
    const blockMiddleTime = 0.5;
    const blockEndTime = 0.9;

    // Block 1 (start) - Left
    gsap.fromTo(
      buildBlocks[0],
      {
        opacity: 0,
        x: -40,
      },
      {
        opacity: 1,
        x: 0,
        scrollTrigger: {
          trigger: section,
          start: `center center+=${window.innerHeight * blockStartTime}`,
          end: `center center+=${window.innerHeight * (blockStartTime + 0.2)}`,
          scrub: 1,
          markers: false,
        },
        duration: 0.5,
        ease: "power2.out",
      },
    );

    // Block 1 exit
    gsap.to(buildBlocks[0], {
      opacity: 0,
      x: -40,
      scrollTrigger: {
        trigger: section,
        start: `center center+=${window.innerHeight * (blockMiddleTime - 0.1)}`,
        end: `center center+=${window.innerHeight * blockMiddleTime}`,
        scrub: 1,
        markers: false,
      },
      duration: 0.5,
      ease: "power2.in",
    });

    // Block 2 (middle) - Right
    gsap.fromTo(
      buildBlocks[1],
      {
        opacity: 0,
        x: 40,
      },
      {
        opacity: 1,
        x: 0,
        scrollTrigger: {
          trigger: section,
          start: `center center+=${window.innerHeight * blockMiddleTime}`,
          end: `center center+=${window.innerHeight * (blockMiddleTime + 0.2)}`,
          scrub: 1,
          markers: false,
        },
        duration: 0.5,
        ease: "power2.out",
      },
    );

    // Block 2 exit
    gsap.to(buildBlocks[1], {
      opacity: 0,
      x: 40,
      scrollTrigger: {
        trigger: section,
        start: `center center+=${window.innerHeight * (blockEndTime - 0.1)}`,
        end: `center center+=${window.innerHeight * blockEndTime}`,
        scrub: 1,
        markers: false,
      },
      duration: 0.5,
      ease: "power2.in",
    });

    // Block 3 (end) - Left
    gsap.fromTo(
      buildBlocks[2],
      {
        opacity: 0,
        x: -40,
      },
      {
        opacity: 1,
        x: 0,
        scrollTrigger: {
          trigger: section,
          start: `center center+=${window.innerHeight * blockEndTime}`,
          end: `center center+=${window.innerHeight * (blockEndTime + 0.2)}`,
          scrub: 1,
          markers: false,
        },
        duration: 0.5,
        ease: "power2.out",
      },
    );

    // Refresh ScrollTrigger to ensure proper sync after setup
    ScrollTrigger.refresh();
  };

  // Initial setup call
  setupTimeline();

  // Handle page refresh/visibility state changes
  // If user presses F5 anywhere on page or returns to tab, ensure proper sync
  const handleRefresh = () => {
    ScrollTrigger.refresh();

    // Re-sync video frame with current scroll position if section is in viewport
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const triggers = ScrollTrigger.getAll().filter(
        (t) => t.vars.trigger === section,
      );
      if (triggers.length > 0) {
        const mainTrigger = triggers[0];
        if (mainTrigger && video.duration) {
          const progress = 1 - mainTrigger.progress;
          video.currentTime = Math.max(
            0,
            Math.min(progress * video.duration, video.duration),
          );
        }
      }
    }
  };

  window.addEventListener("load", handleRefresh, { once: true });
  window.addEventListener("pageshow", handleRefresh);
  window.addEventListener("orientationchange", handleRefresh);
}

// Initialize on DOM ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupBuildSequence);
} else {
  setupBuildSequence();
}
