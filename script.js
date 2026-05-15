document.body.classList.add("js-ready");

const founderLetterTargets = document.querySelectorAll(".founder-letter-text");

const splitFounderLetters = (node, counter) => {
  if (node.nodeType === Node.TEXT_NODE) {
    const fragment = document.createDocumentFragment();
    const text = node.textContent || "";
    const parts = text.split(/(\s+)/);

    parts.forEach((part) => {
      if (!part) {
        return;
      }

      if (/^\s+$/.test(part)) {
        const space = document.createElement("span");
        space.className = "founder-letter-space";
        space.textContent = " ";
        space.setAttribute("aria-hidden", "true");
        fragment.appendChild(space);
        return;
      }

      const word = document.createElement("span");
      word.className = "founder-letter-word";
      word.setAttribute("aria-hidden", "true");

      Array.from(part).forEach((char) => {
        const letter = document.createElement("span");
        letter.className = "founder-letter-char";
        letter.style.setProperty("--letter-index", counter.value);
        letter.textContent = char;
        letter.setAttribute("aria-hidden", "true");
        word.appendChild(letter);
        counter.value += 1;
      });

      fragment.appendChild(word);
    });

    node.parentNode?.replaceChild(fragment, node);
    return;
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return;
  }

  Array.from(node.childNodes).forEach((child) => {
    splitFounderLetters(child, counter);
  });
};

founderLetterTargets.forEach((element, index) => {
  const originalText = element.textContent?.replace(/\s+/g, " ").trim() || "";
  const counter = { value: 0 };

  splitFounderLetters(element, counter);
  element.style.setProperty("--letter-base-delay", `${index * 0.1}s`);
  element.setAttribute("aria-label", originalText);
});

const applyRevealGroup = (selector, variant = "", options = {}) => {
  const { baseDelay = 0, step = 0.08, maxDelay = 0.4 } = options;

  document.querySelectorAll(selector).forEach((element, index) => {
    element.classList.add("reveal");

    if (variant) {
      element.classList.add(variant);
    }

    if (!element.style.getPropertyValue("--reveal-delay")) {
      const delay = Math.min(baseDelay + index * step, maxDelay);
      element.style.setProperty("--reveal-delay", `${delay}s`);
    }
  });
};

applyRevealGroup(".hero-copy > *", "", { baseDelay: 0.04, step: 0.1, maxDelay: 0.36 });
applyRevealGroup(".hero-visual", "reveal-zoom", { baseDelay: 0.18, step: 0, maxDelay: 0.18 });
applyRevealGroup(".about-visual", "reveal-left", { baseDelay: 0.05, step: 0, maxDelay: 0.05 });
applyRevealGroup(".about-copy", "reveal-right", { baseDelay: 0.12, step: 0, maxDelay: 0.12 });
applyRevealGroup(".purpose-card", "", { baseDelay: 0.04, step: 0.12, maxDelay: 0.28 });
applyRevealGroup(".founder-letter-text", "", { baseDelay: 0.02, step: 0.06, maxDelay: 0.22 });
applyRevealGroup(".founder-visual", "reveal-right", { baseDelay: 0.14, step: 0, maxDelay: 0.14 });
applyRevealGroup(".process-intro", "reveal-left", { baseDelay: 0.04, step: 0, maxDelay: 0.04 });
applyRevealGroup(".process-step", "", { baseDelay: 0.04, step: 0.08, maxDelay: 0.28 });
applyRevealGroup(".section-header", "", { baseDelay: 0.02, step: 0, maxDelay: 0.02 });
applyRevealGroup(".service-card", "", { baseDelay: 0.02, step: 0.04, maxDelay: 0.28 });
applyRevealGroup(".gallery-heading", "", { baseDelay: 0.04, step: 0, maxDelay: 0.04 });
applyRevealGroup(".gallery-photo", "reveal-zoom", { baseDelay: 0.04, step: 0.08, maxDelay: 0.72 });
applyRevealGroup(".contact-copy", "reveal-left", { baseDelay: 0.04, step: 0, maxDelay: 0.04 });
applyRevealGroup(".contact-mini-item", "", { baseDelay: 0.08, step: 0.08, maxDelay: 0.2 });
applyRevealGroup(".contact-panel", "reveal-right", { baseDelay: 0.12, step: 0, maxDelay: 0.12 });
applyRevealGroup(".footer-main > *", "", { baseDelay: 0.02, step: 0.06, maxDelay: 0.26 });

const revealElements = document.querySelectorAll(".reveal");
const purposeRevealElements = document.querySelectorAll(".purpose-card.reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -10% 0px",
  }
);

const purposeRevealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.06,
    rootMargin: "0px 0px 14% 0px",
  }
);

revealElements.forEach((element) => {
  if (element.classList.contains("purpose-card")) {
    return;
  }

  revealObserver.observe(element);
});

purposeRevealElements.forEach((element) => {
  purposeRevealObserver.observe(element);
});

const siteHeader = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.classList.toggle("is-active");
    siteNav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("is-active");
      siteNav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    });
  });
}

const navLinks = document.querySelectorAll(".site-nav a");
const sections = document.querySelectorAll("section[id]");

const syncHeaderState = () => {
  if (!siteHeader) {
    return;
  }

  siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
};

const syncNavActiveState = () => {
  let currentSectionId = "home";
  const scrollPosition = window.scrollY + 160;

  // Handle bottom of the page
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
    currentSectionId = "contact";
  } else {
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (scrollPosition >= sectionTop) {
        currentSectionId = section.getAttribute("id") || "home";
      }
    });
  }

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    link.classList.toggle("active", href === `#${currentSectionId}`);
  });
};

syncHeaderState();
syncNavActiveState();

window.addEventListener("scroll", () => {
  syncHeaderState();
  syncNavActiveState();
}, { passive: true });

const galleryTriggers = document.querySelectorAll("[data-gallery-src]");
const galleryLightbox = document.querySelector(".gallery-lightbox");
const galleryLightboxImage = document.querySelector(".gallery-lightbox-image");
const galleryCloseButtons = document.querySelectorAll("[data-gallery-close]");
const galleryImageCache = new Set();

const closeGalleryLightbox = () => {
  if (!galleryLightbox || !galleryLightboxImage) {
    return;
  }

  galleryLightbox.classList.remove("is-open");
  galleryLightbox.setAttribute("aria-hidden", "true");
  galleryLightboxImage.src = "";
  galleryLightboxImage.alt = "";
  document.body.classList.remove("gallery-open");
};

const openGalleryLightbox = (src, alt) => {
  if (!galleryLightbox || !galleryLightboxImage || !src) {
    return;
  }

  galleryLightboxImage.src = src;
  galleryLightboxImage.alt = alt || "Gallery image preview";
  galleryLightbox.classList.add("is-open");
  galleryLightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("gallery-open");
};

galleryTriggers.forEach((trigger) => {
  const source = trigger.dataset.gallerySrc;

  if (!source || galleryImageCache.has(source)) {
    return;
  }

  const preloadImage = new Image();
  preloadImage.src = source;
  galleryImageCache.add(source);
});

galleryTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openGalleryLightbox(
      trigger.dataset.gallerySrc || "",
      trigger.dataset.galleryAlt || "Gallery image preview"
    );
  });
});

galleryCloseButtons.forEach((button) => {
  button.addEventListener("click", closeGalleryLightbox);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeGalleryLightbox();
  }
});

const contactForm = document.querySelector(".contact-form");
const EMAILJS_CONFIG = {
  serviceId: "service_nm4d8qk",
  templateId: "template_1937n75",
  publicKey: "tvcIaRa7CFB7vN5Rc",
  notificationEmail: "easecoworking@gmail.com",
};

if (contactForm instanceof HTMLFormElement) {
  const submitButton = contactForm.querySelector(".contact-submit");
  const statusMessage = contactForm.querySelector(".contact-form-status");
  const requiredFields = Array.from(
    contactForm.querySelectorAll("input[required], select[required], textarea[required]")
  );
  const defaultSubmitMarkup =
    submitButton instanceof HTMLButtonElement ? submitButton.innerHTML : "";
  let isSubmitting = false;

  if (window.emailjs?.init) {
    window.emailjs.init({
      publicKey: EMAILJS_CONFIG.publicKey,
    });
  }

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      );
  };

  const validatePhone = (phone) => {
    // Strict 10 digit validation
    return /^\d{10}$/.test(phone);
  };

  const isFieldValid = (field) => {
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) {
      return false;
    }

    const value = field.value.trim();
    if (value === "") return false;

    if (field.name === "email") {
      return validateEmail(value);
    }

    if (field.name === "phone") {
      return validatePhone(value);
    }

    return true;
  };

  const setFormStatus = (message, state = "") => {
    if (!(statusMessage instanceof HTMLElement)) {
      return;
    }

    statusMessage.hidden = !message;
    statusMessage.textContent = message;

    if (state) {
      statusMessage.dataset.state = state;
      return;
    }

    delete statusMessage.dataset.state;
  };

  const setSubmitLoadingState = (loading) => {
    isSubmitting = loading;

    if (!(submitButton instanceof HTMLButtonElement)) {
      return;
    }

    submitButton.classList.toggle("is-loading", loading);
    submitButton.disabled = loading || !requiredFields.every(isFieldValid);
    submitButton.innerHTML = loading ? "Sending..." : defaultSubmitMarkup;
  };

  const syncContactSubmitState = () => {
    if (!(submitButton instanceof HTMLButtonElement)) {
      return;
    }

    const isReady = requiredFields.every(isFieldValid);
    submitButton.disabled = isSubmitting || !isReady;
  };

  requiredFields.forEach((field) => {
    field.addEventListener("input", syncContactSubmitState);
    field.addEventListener("change", syncContactSubmitState);
  });

  syncContactSubmitState();

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const isReady = requiredFields.every(isFieldValid);
    if (!isReady) {
      setFormStatus("Please fill all required fields correctly.", "error");
      syncContactSubmitState();
      return;
    }

    if (!window.emailjs?.send) {
      setFormStatus("Email service is unavailable right now. Please try again.", "error");
      return;
    }

    const formData = new FormData(contactForm);
    const fullName = String(formData.get("name") || "").trim();
    const businessEmail = String(formData.get("email") || "").trim();
    const phoneNumber = String(formData.get("phone") || "").trim();
    const companyName = String(formData.get("company") || "").trim();
    const location = String(formData.get("location") || "").trim();
    const teamSize = String(formData.get("team_size") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const templateParams = {
      name: fullName,
      from_name: fullName,
      user_name: fullName,
      email: businessEmail,
      from_email: businessEmail,
      user_email: businessEmail,
      reply_to: businessEmail,
      phone: phoneNumber,
      phone_number: phoneNumber,
      contact_number: phoneNumber,
      company: companyName,
      company_name: companyName,
      location,
      preferred_location: location,
      team_size: teamSize,
      message,
      enquiry: message,
      requirements: message,
      subject: `New workspace enquiry from ${fullName}`,
      form_name: "Ease Coworking Contact Form",
      to_email: EMAILJS_CONFIG.notificationEmail,
      submitted_at: new Date().toLocaleString(),
    };

    try {
      setFormStatus("", "");
      setSubmitLoadingState(true);

      await window.emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams
      );

      contactForm.reset();
      setFormStatus("Thanks! Your Message has been sent successfully. We will get back to you soon.", "success");
    } catch (error) {
      console.error("EmailJS submission failed", error);
      setFormStatus("Message not sent. Please try again. ", "error");
    } finally {
      setSubmitLoadingState(false);
      syncContactSubmitState();
    }
  });
}
