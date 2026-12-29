"use strict";
const projects = {
  algarve: {
    type: "Full-stack SaaS · Marketplace",
    title: "Algarve Connect",
    summary: "A live multi-service platform connecting locals, expatriates, and visitors with businesses and professional service providers across Portugal’s Algarve region.",
    contributions: [
      "Developed and maintained Django backend services, REST APIs, and Next.js web features.",
      "Implemented Stripe subscription and payment workflows, VAT support, Pioneer memberships, and promotional offers.",
      "Built role-based admin and provider management functionality, along with AWS S3 media integrations.",
      "Supported production delivery, validation, performance improvements, and client requirements."
    ],
    tags: ["Django", "Next.js", "PostgreSQL", "Stripe", "AWS S3", "REST APIs"],
    live: "https://algarveconnect.pt/"
  },
  idle: {
    type: "Backend engineering · Microservices",
    title: "Idle Hand",
    summary: "An enterprise-level barbering marketplace and business management platform supporting individual customers, barbers, staff, and B2B business operations.",
    contributions: [
      "Developed Go microservices and gRPC integrations for booking, business, and marketplace workflows.",
      "Implemented booking lifecycle features, including rebooking, schedule management, and automated appointment processing.",
      "Worked on staff management, earnings, loyalty rewards, payment flows, and financial and sales reporting.",
      "Supported role-based permissions, B2B catalogue operations, and SMS reminders via Twilio."
    ],
    tags: ["Go", "Echo", "gRPC", "PostgreSQL", "Microservices", "Twilio"]
  },
  visume: {
    type: "Full-stack engineering · Recruitment",
    title: "Visume",
    summary: "A hospitality recruitment platform connecting restaurants with chefs and other professionals, with web and mobile experiences for the recruitment journey.",
    contributions: [
      "Built and maintained backend services and responsive web features using the MERN stack.",
      "Implemented REST APIs for job posting, candidate management, interview scheduling, and onboarding workflows.",
      "Contributed to subscription plans and secure authentication with JWT, email verification, and OTP-based flows.",
      "Integrated third-party services supporting core business functionality."
    ],
    tags: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs", "JWT"],
    live: "https://www.visumejobs.com/"
  },
  orlee: {
    type: "Applied AI · Knowledge retrieval",
    title: "Órlee",
    summary: "A bilingual knowledge platform for Hebrew and English queries about Torah-related material, using retrieval-augmented generation to ground responses in relevant source context.",
    contributions: [
      "Built FastAPI services for bilingual information retrieval and LLM interaction.",
      "Implemented semantic search with OpenAI embeddings and PostgreSQL/pgvector.",
      "Designed document chunking, retrieval workflows, and context-aware answer generation.",
      "Added prompt guardrails to help keep responses within the project’s knowledge scope."
    ],
    tags: ["Python", "FastAPI", "OpenAI API", "PostgreSQL", "pgvector", "RAG"]
  },
  wolf: {
    type: "Backend engineering · Logistics",
    title: "WolfDriver",
    summary: "A web and mobile logistics platform supporting delivery workflows and communication between drivers, stores, dispatchers, and customers.",
    contributions: [
      "Worked on Supabase/PostgreSQL and Netlify Functions for production backend workflows.",
      "Improved incoming email and attachment processing and background retry reliability.",
      "Contributed to Twilio SMS and voice integrations supporting delivery communications.",
      "Implemented driver map functionality for the Expo mobile application."
    ],
    tags: ["Supabase", "PostgreSQL", "Netlify Functions", "Twilio", "Expo", "React Native"]
  },
  neighborhood: {
    type: "University capstone · Mobile and community",
    title: "Neighborhood Connect",
    summary: "My final-year project at FAST-NUCES: a community-focused mobile application with tools for neighborhood communication, connectivity, and safety.",
    contributions: [
      "Developed a cross-platform Flutter and Firebase application.",
      "Implemented real-time messaging, location-based alerts, and SOS functionality.",
      "Built companion web functionality and integrated an API-powered chatbot for user assistance."
    ],
    tags: ["Flutter", "Firebase", "Next.js", "Real-time chat", "Chatbot"],
    github: "https://github.com/MianAhmadWaheed"
  }
};

const filterButtons = [...document.querySelectorAll("[data-filter]")];
const cards = [...document.querySelectorAll(".project-card")];
const filterStatus = document.getElementById("filter-status");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    let count = 0;
    cards.forEach(card => {
      const matches = filter === "all" || card.dataset.categories.split(" ").includes(filter);
      card.hidden = !matches;
      if (matches) count++;
    });
    filterStatus.textContent = count + (count === 1 ? " project shown" : " projects shown");
  });
});

const dialog = document.getElementById("project-dialog");
let dialogTrigger;
function openProject(key, trigger) {
  const project = projects[key];
  if (!project) return;
  dialogTrigger = trigger;
  document.getElementById("dialog-type").textContent = project.type;
  document.getElementById("dialog-title").textContent = project.title;
  document.getElementById("dialog-summary").textContent = project.summary;
  const contributions = document.getElementById("dialog-contributions");
  contributions.replaceChildren(...project.contributions.map(text => {
    const li = document.createElement("li"); li.textContent = text; return li;
  }));
  document.getElementById("dialog-tags").replaceChildren(...project.tags.map(text => {
    const span = document.createElement("span"); span.textContent = text; return span;
  }));
  const links = document.getElementById("dialog-links");
  links.replaceChildren();
  const href = project.live || project.github;
  if (href) {
    const a = document.createElement("a"); a.href = href; a.target = "_blank"; a.rel = "noopener"; a.className = "button primary";
    a.textContent = project.live ? "Visit live website ↗" : "Explore my GitHub ↗";
    links.appendChild(a);
  }
  const contact = document.createElement("a");
  contact.href = "#contact"; contact.className = "button secondary"; contact.textContent = "Discuss my work ↗";
  contact.addEventListener("click", () => dialog.close()); links.appendChild(contact);
  dialog.showModal();
  document.body.style.overflow = "hidden";
  dialog.querySelector(".dialog-close").focus();
}
document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => openProject(button.dataset.project, button));
});
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  }
});
dialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  if (dialogTrigger) dialogTrigger.focus({preventScroll: true});
});

const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("navigation");
function closeNav() { toggle.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); }
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeNav));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) { closeNav(); toggle.focus(); }
});
window.matchMedia("(min-width: 781px)").addEventListener("change", closeNav);

const mail = "aw6065209@gmail.com";
const copyButton = document.getElementById("copy-email");
copyButton.addEventListener("click", async () => {
  let copied = false;
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(mail); copied = true; }
    else {
      const input = document.createElement("textarea");
      input.value = mail; input.style.position = "fixed"; input.style.opacity = "0";
      document.body.appendChild(input); input.select(); copied = document.execCommand("copy"); input.remove();
    }
  } catch (_) {}
  const status = document.getElementById("copy-status");
  if (copied) { copyButton.textContent = "Copied!"; status.textContent = "Email address copied."; }
  else { copyButton.textContent = "Copy failed"; status.textContent = "Please select the email address to copy it manually."; }
  setTimeout(() => copyButton.textContent = "Copy", 2200);
});
document.getElementById("year").textContent = new Date().getFullYear();
if ("IntersectionObserver" in window) {
  const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const link = navLinks.find(item => item.hash === "#" + entry.target.id);
      if (!link) return;
      link.classList.toggle("active", entry.isIntersecting);
      if (entry.isIntersecting) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, {rootMargin: "-20% 0px -55% 0px"});
  navLinks.forEach(link => {const section = document.querySelector(link.hash); if (section) observer.observe(section);});
}
