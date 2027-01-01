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
    live: "https://algarveconnect.pt/",
    screenshots: [
      ["algarve-home.webp", "Algarve Connect website", "Public landing page and mobile app introduction"],
      ["algarve-pioneer.webp", "Pioneer membership page", "Business onboarding and Pioneer membership"],
      ["algarve-mobile.webp", "Algarve Connect mobile experience", "Mobile onboarding, local services and event discovery"],
      ["algarve-community.webp", "Algarve Connect mobile community", "Service profiles, community groups and demo messaging"]
    ]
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
    tags: ["Go", "Echo", "gRPC", "PostgreSQL", "Microservices", "Twilio"],
    live: "https://www.idlehand.com/",
    screenshots: [
      ["idle-home.webp", "Idle Hand website", "Public marketplace and service discovery"],
      ["idle-mobile.webp", "Idle Hand mobile booking", "Salon discovery, service selection and appointment scheduling"],
      ["idle-payments.webp", "Idle Hand booking and payments", "Payment options and booking management"]
    ]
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
    live: "https://www.visumejobs.com/",
    screenshots: [
      ["visume-home.webp", "Visume website", "Job seeker landing page and app preview"],
      ["visume-employer.webp", "Visume employer experience", "Employer landing page with the AI concierge interface"],
      ["visume-mobile.webp", "Visume mobile app", "Hospitality profiles, job listings and recruitment experience"]
    ]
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
const gallery = document.getElementById("project-gallery");
const galleryImage = document.getElementById("gallery-image");
const galleryCount = document.getElementById("gallery-count");
const galleryCaption = document.getElementById("gallery-caption");
const galleryFull = document.getElementById("gallery-full");
const galleryThumbs = document.getElementById("gallery-thumbs");
const galleryPrev = document.getElementById("gallery-prev");
const galleryNext = document.getElementById("gallery-next");
let activeScreens = [], activeScreenIndex = 0;
let dialogTrigger;
function showScreenshot(index) {
  if (!activeScreens.length) return;
  activeScreenIndex = (index + activeScreens.length) % activeScreens.length;
  const [filename, alt, caption] = activeScreens[activeScreenIndex];
  const src = "assets/projects/" + filename;
  galleryImage.src = src;
  galleryImage.alt = alt;
  galleryFull.href = src;
  galleryFull.setAttribute("aria-label", "View full-size screenshot: " + alt);
  galleryCount.textContent = (activeScreenIndex + 1) + " / " + activeScreens.length;
  galleryCaption.textContent = caption;
  Array.from(galleryThumbs.children).forEach((button, i) => {
    button.setAttribute("aria-pressed", String(i === activeScreenIndex));
  });
}
function setupGallery(project) {
  activeScreens = project.screenshots || [];
  gallery.hidden = !activeScreens.length;
  dialog.classList.toggle("has-gallery", activeScreens.length > 0);
  galleryThumbs.replaceChildren();
  if (!activeScreens.length) {
    galleryImage.removeAttribute("src");
    galleryImage.alt = "";
    galleryFull.removeAttribute("href");
    return;
  }
  activeScreens.forEach(([filename, alt], i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-thumb";
    button.setAttribute("aria-label", "View screenshot " + (i + 1) + ": " + alt);
    button.setAttribute("aria-pressed", "false");
    const img = document.createElement("img");
    img.src = "assets/projects/" + filename;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    button.appendChild(img);
    button.addEventListener("click", () => showScreenshot(i));
    galleryThumbs.appendChild(button);
  });
  galleryPrev.hidden = galleryNext.hidden = activeScreens.length < 2;
  showScreenshot(0);
}
galleryPrev.addEventListener("click", () => showScreenshot(activeScreenIndex - 1));
galleryNext.addEventListener("click", () => showScreenshot(activeScreenIndex + 1));
gallery.addEventListener("keydown", event => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  showScreenshot(activeScreenIndex + (event.key === "ArrowRight" ? 1 : -1));
});
function openProject(key, trigger) {
  const project = projects[key];
  if (!project) return;
  dialogTrigger = trigger;
  document.getElementById("dialog-type").textContent = project.type;
  document.getElementById("dialog-title").textContent = project.title;
  document.getElementById("dialog-summary").textContent = project.summary;
  setupGallery(project);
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
  dialog.scrollTop = 0;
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

/* Local-only workflow simulations. No connections to external services. */
const workflowExamples = {
  leads: {
    title: "Lead to CRM",
    description: "Capture a new inquiry, qualify it, update your CRM and notify your team.",
    steps: [["↳","Web form","New inquiry"],["✳","Classify lead","AI / rules"],["▤","Update CRM","HubSpot"],["↗","Notify team","Email / Slack"]],
    logs: ["Trigger: sample inquiry from Acme Studio","Qualification: product development · high priority","CRM: sample lead record prepared","Notification: team message prepared"],
    result: "✓ 4 steps completed in this simulation.\nSample output: a qualified lead, CRM record and team notification."
  },
  support: {
    title: "AI support assistant",
    description: "Receive a support request, find relevant knowledge, draft a response and route it for review.",
    steps: [["↳","New ticket","Support inbox"],["▦","Retrieve context","Knowledge base"],["✳","Draft response","LLM agent"],["✓","Human review","Approval queue"]],
    logs: ["Trigger: sample ticket — “How do I update billing?”","Retrieval: matched sample billing help article","AI step: template-based sample draft prepared","Review: response placed in a simulated approval queue"],
    result: "✓ 4 steps completed in this simulation.\nSample output: a contextual draft ready for human review."
  },
  reporting: {
    title: "Reporting automation",
    description: "Collect business data, transform records, create a summary and prepare a scheduled report.",
    steps: [["◷","Schedule","Daily trigger"],["▦","Collect data","APIs / database"],["{ }","Transform","Python / rules"],["↗","Send report","Email / dashboard"]],
    logs: ["Trigger: sample daily schedule","Data: 3 mock sales entries loaded","Processing: sample totals calculated (12 + 8 + 5 = 25)","Report: daily summary prepared"],
    result: "✓ 4 steps completed in this simulation.\nSample output: a daily operations report with a sample total of 25."
  }
};
let activeWorkflow = "leads";
let workflowRun = 0;
let running = false;
const workflowCanvas = document.getElementById("workflow-canvas");
const runButton = document.getElementById("run-workflow");
const executionLabel = document.getElementById("execution-label");
const workflowOutput = document.getElementById("workflow-output");
const workflowState = document.getElementById("workflow-state");
const workflowOptions = [...document.querySelectorAll("[data-workflow]")];
function renderWorkflow(key) {
  workflowRun++;
  activeWorkflow = key;
  running = false;
  workflowOptions.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.workflow === key)));
  const item = workflowExamples[key];
  document.getElementById("workflow-title").textContent = item.title;
  document.getElementById("workflow-description").textContent = item.description;
  workflowCanvas.replaceChildren();
  item.steps.forEach(([icon, title, label], index) => {
    if (index) {
      const divider = document.createElement("span");divider.textContent="→";divider.className="workflow-connector";divider.setAttribute("aria-hidden","true");workflowCanvas.append(divider);
    }
    const step = document.createElement("div");step.className="workflow-node";
    const symbol=document.createElement("span");symbol.className="workflow-node-icon";symbol.textContent=icon;symbol.setAttribute("aria-hidden","true");
    const name=document.createElement("strong");name.textContent=title;
    const detail=document.createElement("small");detail.textContent=label;
    step.append(symbol,name,detail);workflowCanvas.append(step);
  });
  workflowState.textContent="Ready";executionLabel.textContent="Awaiting run";workflowOutput.textContent="Select Run demo to see a sample execution.";runButton.disabled=false;runButton.innerHTML='Run demo <span aria-hidden="true">▶</span>';
}
workflowOptions.forEach(button => button.addEventListener("click",()=>renderWorkflow(button.dataset.workflow)));
runButton.addEventListener("click",async()=>{
  if(running)return;
  running=true;
  const id=++workflowRun,item=workflowExamples[activeWorkflow],nodes=[...workflowCanvas.querySelectorAll(".workflow-node")],connectors=[...workflowCanvas.querySelectorAll(".workflow-connector")];
  nodes.forEach(n=>n.classList.remove("running","completed"));connectors.forEach(n=>n.classList.remove("completed"));
  workflowState.textContent="Running";executionLabel.textContent="Executing…";workflowOutput.textContent="Starting sample workflow…";runButton.disabled=true;runButton.textContent="Running…";
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lines=[];
  for(let i=0;i<nodes.length;i++){
    if(id!==workflowRun)return;
    nodes[i].classList.add("running");
    if(!reduce) await new Promise(resolve=>setTimeout(resolve,550));
    if(id!==workflowRun)return;
    nodes[i].classList.remove("running");nodes[i].classList.add("completed");if(connectors[i])connectors[i].classList.add("completed");
    lines.push("✓ "+item.logs[i]);workflowOutput.textContent=lines.join("\n");
  }
  if(id!==workflowRun)return;
  workflowState.textContent="Completed";executionLabel.textContent="Simulation successful";workflowOutput.textContent=lines.join("\n")+"\n\n"+item.result;runButton.disabled=false;runButton.innerHTML='Run again <span aria-hidden="true">↻</span>';running=false;
});
renderWorkflow("leads");

/* Project brief: visitor controls sending through their own email or WhatsApp. */
const briefDialog=document.getElementById("brief-dialog");
const briefForm=document.getElementById("brief-form");
const briefService=document.getElementById("brief-service");
let briefTrigger;
document.querySelectorAll("[data-start-project]").forEach(button=>{
  button.addEventListener("click",()=>{
    briefTrigger=button;briefService.value=button.dataset.startProject;
    briefDialog.showModal();document.body.style.overflow="hidden";briefService.focus();
  });
});
briefDialog.querySelector(".dialog-close").addEventListener("click",()=>briefDialog.close());
briefDialog.addEventListener("click",event=>{
  if(event.target===briefDialog){const box=briefDialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)briefDialog.close();}
});
briefDialog.addEventListener("close",()=>{
  document.body.style.overflow="";if(briefTrigger)briefTrigger.focus({preventScroll:true});
});
briefForm.addEventListener("submit",event=>{
  event.preventDefault();
  const details=document.getElementById("brief-details").value.trim();
  if(!details)return document.getElementById("brief-details").focus();
  const subject="Project inquiry: "+briefService.value;
  const message=["Hi Ahmad,","I’d like to discuss a project.","","Service: "+briefService.value,"Project stage: "+document.getElementById("brief-stage").value,"Timeline: "+document.getElementById("brief-timeline").value,"","Project details:",details].join("\n");
  const channel=event.submitter?.value || "email";
  if(channel==="whatsapp"){window.open("https://wa.me/923037105970?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");}
  else {window.location.href="mailto:aw6065209@gmail.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(message);}
});

/* Featured work carousel: shared case studies, manual and automatic rotation. */
(() => {
  const carousel = document.querySelector(".hero-showcase");
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll(".showcase-slide")];
  const dots = [...carousel.querySelectorAll("[data-slide]")];
  const toggle = document.getElementById("showcase-play");
  const count = document.getElementById("showcase-count");
  const status = document.getElementById("showcase-status");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let active = 0, timer = null, paused = motion.matches, hovering = false, visible = true;
  function updateToggle() {
    toggle.setAttribute("aria-label", paused ? "Play automatic slideshow" : "Pause automatic slideshow");
    toggle.querySelector("span").textContent = paused ? "▶" : "Ⅱ";
  }
  function schedule() {
    clearTimeout(timer);
    timer = null;
    if (!paused && !hovering && visible && !document.hidden && !dialog.open && !briefDialog.open) {
      timer = setTimeout(() => { show(active + 1); schedule(); }, 5000);
    }
  }
  function show(index, announce = false) {
    const next = (index + slides.length) % slides.length;
    if (next === active) return;
    active = next;
    slides.forEach((slide, i) => {
      const selected = i === active;
      slide.classList.toggle("is-active", selected);
      slide.inert = !selected;
      if (selected) slide.removeAttribute("aria-hidden");
      else slide.setAttribute("aria-hidden", "true");
      dots[i].setAttribute("aria-current", String(selected));
    });
    count.textContent = String(active + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    if (announce) status.textContent = slides[active].getAttribute("aria-label");
  }
  function choose(index) {
    paused = true;
    updateToggle();
    show(index, true);
    schedule();
  }
  document.getElementById("showcase-prev").addEventListener("click", () => choose(active - 1));
  document.getElementById("showcase-next").addEventListener("click", () => choose(active + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => choose(i)));
  toggle.addEventListener("click", () => { paused = !paused; updateToggle(); schedule(); });
  carousel.addEventListener("pointerenter", event => { if (event.pointerType === "mouse") { hovering = true; schedule(); } });
  carousel.addEventListener("pointerleave", () => { hovering = false; schedule(); });
  carousel.addEventListener("focusin", event => {
    if (event.target !== toggle && !paused) { paused = true; updateToggle(); schedule(); }
  });
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", event => {
    if (event.matches) { paused = true; updateToggle(); schedule(); }
  });
  [dialog, briefDialog].forEach(item => {
    item.addEventListener("close", schedule);
    if ("MutationObserver" in window) new MutationObserver(schedule).observe(item, {attributes: true, attributeFilter: ["open"]});
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; schedule(); }, {threshold: .15}).observe(carousel);
  }
  updateToggle();
  schedule();
})();
