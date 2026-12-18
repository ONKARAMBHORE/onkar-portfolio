const menuToggle = document.querySelector(".menu-toggle");
const menuIcon = menuToggle ? menuToggle.querySelector("i") : null;
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const header = document.querySelector(".header");
const progressBar = document.querySelector(".scroll-progress");
const backToTop = document.querySelector(".back-to-top");
const projectsToggle = document.querySelector(".projects-toggle");
const secondaryProjects = document.querySelector("#secondary-projects");
const sections = document.querySelectorAll("main section[id]");

function closeMenu() {
    if (!menuToggle || !navMenu) return;

    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    if (menuIcon) menuIcon.className = "fa-solid fa-bars";
}

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
        if (menuIcon) {
            menuIcon.className = isOpen
                ? "fa-solid fa-xmark"
                : "fa-solid fa-bars";
        }
    });

    navLinks.forEach(link => link.addEventListener("click", closeMenu));

    document.addEventListener("click", event => {
        if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });
}

function updateScrollUI() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

    if (progressBar) progressBar.style.width = `${progress}%`;
    if (header) {
        header.style.boxShadow = window.scrollY > 24
            ? "0 8px 26px rgba(32, 29, 53, 0.1)"
            : "";
    }
    if (backToTop) {
        backToTop.classList.toggle("visible", window.scrollY > 500);
    }

    let activeSection = "";
    const activationPoint = window.scrollY + (header ? header.offsetHeight : 0) + 100;

    sections.forEach(section => {
        if (section.offsetTop <= activationPoint) activeSection = section.id;
    });

    navLinks.forEach(link => {
        const isActive = link.getAttribute("href") === `#${activeSection}`;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

let scrollUpdateQueued = false;
window.addEventListener("scroll", () => {
    if (scrollUpdateQueued) return;

    scrollUpdateQueued = true;
    window.requestAnimationFrame(() => {
        updateScrollUI();
        scrollUpdateQueued = false;
    });
}, { passive: true });

window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeMenu();
    updateScrollUI();
});

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, " +
    ".experience-card, .project-card, .education-card, " +
    ".service-card, .contact-content, .repository-card"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => element.classList.add("visible"));
}

if (projectsToggle && secondaryProjects) {
    projectsToggle.addEventListener("click", () => {
        const isExpanded = projectsToggle.getAttribute("aria-expanded") !== "true";
        projectsToggle.setAttribute("aria-expanded", String(isExpanded));
        secondaryProjects.hidden = !isExpanded;
        projectsToggle.querySelector("span").textContent = isExpanded
            ? "Show fewer projects"
            : "Show 13 more projects";
    });
}

const copyright = document.querySelector(".copyright");
if (copyright) {
    copyright.innerHTML =
        `&copy; ${new Date().getFullYear()} Onkar Ambhore. All rights reserved.`;
}

updateScrollUI();
