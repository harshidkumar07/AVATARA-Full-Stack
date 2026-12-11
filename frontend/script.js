const API_URL = "http://localhost:8080/api/enquiries";

// Journal articles
const articles = [
  {
    title: "The Future of Luxury Architecture",
    image: "assets/images/journal-01.jpg",
    intro:
      "Exploring the forms, materials and ideas shaping tomorrow's extraordinary homes.",
    paragraphs: [
      "Luxury architecture is evolving beyond visual grandeur. Today, exceptional homes are defined by thoughtful design, meaningful spaces and a deeper connection with their surroundings.",
      "Natural materials, expansive openings and carefully considered proportions are shaping a new architectural language. Stone, timber and glass work together to create spaces that feel both timeless and contemporary.",
      "Technology also plays an important role. Intelligent lighting, climate control and integrated systems bring convenience without compromising the character of a home.",
      "The future of luxury architecture lies in creating residences that are personal, enduring and connected to the way people truly want to live.",
    ],
  },
  {
    title: "Designing Around Nature",
    image: "assets/images/journal-02.jpg",
    intro:
      "Discovering the harmony between architecture, landscape and the natural world.",
    paragraphs: [
      "The most meaningful architecture does not compete with nature. It works alongside it, responding to the landscape and allowing the surrounding environment to become part of the experience.",
      "Carefully positioned windows, open courtyards and natural ventilation create a relationship between indoor and outdoor spaces.",
      "Materials such as stone and timber help a residence feel connected to its location. Gardens, water features and native planting further strengthen that relationship.",
      "Designing around nature is ultimately about creating a quieter, more considered way of living.",
    ],
  },
  {
    title: "The Art of Minimalist Living",
    image: "assets/images/journal-03.jpg",
    intro:
      "Finding beauty in simplicity, thoughtful details and purposeful spaces.",
    paragraphs: [
      "Minimalist living is not simply about having fewer things. It is about making thoughtful choices and allowing every element of a space to serve a purpose.",
      "Clean architectural lines, balanced proportions and restrained material palettes create environments that feel calm and considered.",
      "Natural light and carefully selected textures bring warmth to simple interiors. Rather than relying on decoration, the character of a room comes from its materials, details and proportions.",
      "True minimalism creates room for what matters, bringing clarity and intention into everyday living.",
    ],
  },
];

// Navigation
const navMenu = document.querySelector(".nav-menu");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

function closeMenu() {
  if (!navMenu || !menuToggle) return;

  navMenu.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

if (navMenu && menuToggle) {
  menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!navMenu.contains(event.target)) {
      closeMenu();
    }
  });
}

// Journal reader
const journalReader = document.querySelector("#journal-reader");
const readerTitle = document.querySelector("#journal-reader-title");
const readerIntro = document.querySelector("#journal-reader-intro");
const readerImage = document.querySelector("#journal-reader-image");
const readerBody = document.querySelector("#journal-reader-body");
const journalBack = document.querySelector(".journal-back");
const journalSection = document.querySelector("#journal");

let lastReadButton = null;

function updateBodyLock() {
  const articleOpen = journalReader?.classList.contains("active");
  const enquiryOpen = enquiryModal?.classList.contains("active");

  document.body.classList.toggle(
    "modal-open",
    Boolean(articleOpen || enquiryOpen),
  );
}

function openArticle(index, button) {
  const article = articles[index];

  if (
    !journalReader ||
    !readerTitle ||
    !readerIntro ||
    !readerImage ||
    !readerBody
  ) {
    console.error("Journal reader elements could not be found.");
    return;
  }

  if (!article) {
    console.error("Invalid article index:", index);
    return;
  }

  lastReadButton = button;

  readerTitle.textContent = article.title;
  readerIntro.textContent = article.intro;

  readerImage.style.backgroundImage = `url("${article.image}")`;
  readerImage.style.backgroundPosition =
    index === 2 ? "center bottom" : "center";

  readerBody.replaceChildren();

  article.paragraphs.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    readerBody.appendChild(p);
  });

  closeMenu();

  journalReader.inert = false;
  journalReader.setAttribute("aria-hidden", "false");
  journalReader.classList.add("active");

  updateBodyLock();

  journalReader.scrollTop = 0;
  readerTitle.focus({ preventScroll: true });
}

function closeArticle() {
  if (!journalReader) return;

  journalReader.classList.remove("active");
  journalReader.setAttribute("aria-hidden", "true");
  journalReader.inert = true;

  updateBodyLock();

  if (lastReadButton) {
    lastReadButton.focus({ preventScroll: true });
  } else {
    journalSection?.scrollIntoView({ behavior: "smooth" });
  }
}

document.addEventListener("click", (event) => {
  const button = event.target.closest(".journal-read");

  if (!button) return;

  event.preventDefault();

  openArticle(Number(button.dataset.article), button);
});

journalBack?.addEventListener("click", closeArticle);

// Private enquiry modal
const enquiryModal = document.querySelector("#enquiry-modal");
const enquiryForm = document.querySelector("#enquiry-form");
const enquiryClose = document.querySelector(".enquiry-close");
const enquiryButton = document.querySelector("#open-enquiry");
const enquirySuccess = document.querySelector("#enquiry-success");
const enquirySubmit = document.querySelector(".enquiry-submit");
const enquiryName = document.querySelector("#enquiry-name");
const enquiryInterest = document.querySelector("#enquiry-interest");

let lastEnquiryTrigger = null;

function openEnquiry(button, residence = "") {
  if (!enquiryModal) return;

  lastEnquiryTrigger = button;

  if (residence && enquiryInterest) {
    enquiryInterest.value = residence;
  }

  closeMenu();

  enquiryModal.inert = false;
  enquiryModal.setAttribute("aria-hidden", "false");
  enquiryModal.classList.add("active");

  updateBodyLock();

  enquiryName?.focus({ preventScroll: true });
}

function closeEnquiry() {
  if (!enquiryModal) return;

  enquiryModal.classList.remove("active");
  enquiryModal.setAttribute("aria-hidden", "true");
  enquiryModal.inert = true;

  updateBodyLock();

  lastEnquiryTrigger?.focus({ preventScroll: true });
}

enquiryButton?.addEventListener("click", (event) => {
  event.preventDefault();
  openEnquiry(enquiryButton);
});

document.querySelectorAll(".residence-enquiry").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();

    openEnquiry(button, button.dataset.residence || "");
  });
});

enquiryClose?.addEventListener("click", closeEnquiry);

enquiryModal?.addEventListener("click", (event) => {
  if (event.target === enquiryModal) {
    closeEnquiry();
  }
});

// Enquiry form submission
enquiryForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!enquiryForm.reportValidity()) return;

  const formData = new FormData(enquiryForm);

  const enquiry = {
    name: formData.get("name").trim(),
    email: formData.get("email").trim(),
    phone: formData.get("phone").trim(),
    residence: formData.get("interest"),
    message: formData.get("message").trim(),
  };

  enquirySubmit.disabled = true;
  enquirySubmit.textContent = "SENDING...";
  enquirySuccess.textContent = "";
  enquirySuccess.classList.remove("active", "error");

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(enquiry),
    });

    if (!response.ok) {
      throw new Error(`Enquiry submission failed (${response.status}).`);
    }

    enquirySuccess.textContent =
      "Thank you. Your enquiry has been received successfully.";

    enquirySuccess.classList.add("active");
    enquiryForm.reset();
  } catch (error) {
    console.error("Enquiry error:", error);

    enquirySuccess.textContent =
      "We couldn't send your enquiry. Please try again.";

    enquirySuccess.classList.add("active", "error");
  } finally {
    enquirySubmit.disabled = false;
    enquirySubmit.textContent = "SEND ENQUIRY";
  }
});

// Keyboard controls
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (enquiryModal?.classList.contains("active")) {
    closeEnquiry();
    return;
  }

  if (journalReader?.classList.contains("active")) {
    closeArticle();
    return;
  }

  closeMenu();
});
