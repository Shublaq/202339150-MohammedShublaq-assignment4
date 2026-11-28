// Select the text and get the visitor's current hour.
const greeting = document.getElementById("greeting");
const currentHour = new Date().getHours();

// Change the greeting according to the current time.
if (currentHour < 12) {
    greeting.textContent = "Good morning, I am";
}
else if (currentHour < 18) {
    greeting.textContent = "Good afternoon, I am";
}
else {
    greeting.textContent = "Good evening, I am";
}

// One state object keeps filtering and sorting consistent with each other.
const state = {
    category: "all",
    sort: "featured",
    theme: document.documentElement.dataset.theme
};

const filterButtons = document.querySelectorAll(".filterButton");
const projectGrid = document.getElementById("projectsGrid");
// Keep the original order so visitors can return to Featured order.
const projectCards = Array.from(projectGrid.querySelectorAll(".projectCard"));
const sortSelect = document.getElementById("projectSort");
const projectCount = document.getElementById("projectCount");
// Controls already occupy their final space in HTML; enable rather than reveal them.
sortSelect.disabled = false;
filterButtons.forEach(function (button) {
    button.disabled = false;
});

function renderProjects() {
    const orderedCards = [...projectCards];

    if (state.sort !== "featured") {
        orderedCards.sort(function (first, second) {
            const firstTitle = first.querySelector("h3").textContent;
            const secondTitle = second.querySelector("h3").textContent;
            const comparison = firstTitle.localeCompare(secondTitle, "en");
            return state.sort === "az" ? comparison : -comparison;
        });
    }

    let visibleCount = 0;
    const fragment = document.createDocumentFragment();

    orderedCards.forEach(function (project) {
        project.hidden = state.category !== "all" &&
            project.dataset.category !== state.category;
        if (!project.hidden) visibleCount += 1;
        fragment.append(project);
    });

    projectGrid.append(fragment);
    filterButtons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.filter === state.category));
    });
    projectCount.textContent = `${visibleCount} of ${projectCards.length} projects shown.`;
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        state.category = button.dataset.filter;
        renderProjects();
    });
});

sortSelect.addEventListener("change", function () {
    state.sort = sortSelect.value;
    renderProjects();
});
renderProjects();

// A skill link can point to a card hidden by the current filter.
function revealProject(category) {
    if (state.category !== "all" && state.category !== category) {
        state.category = "all";
        renderProjects();
    }
}

document.querySelectorAll("[data-project-skill]").forEach(function (link) {
    link.addEventListener("click", function () {
        revealProject(link.dataset.projectSkill);
    });
});

window.addEventListener("hashchange", function () {
    const card = projectCards.find(function (project) {
        return "#" + project.id === window.location.hash;
    });
    if (card && card.hidden) {
        revealProject(card.dataset.category);
        card.scrollIntoView();
    }
});

// Keep the button, document theme, and stored preference in sync.
const themeToggle = document.getElementById("themeToggle");
themeToggle.disabled = false;

function renderTheme() {
    document.documentElement.dataset.theme = state.theme;
    const isDark = state.theme === "dark";
    themeToggle.setAttribute("aria-checked", String(isDark));
    themeToggle.title = isDark ? "Switch to light theme" : "Switch to dark theme";
}

renderTheme();
document.documentElement.classList.add("themeReady");
themeToggle.addEventListener("click", function () {
    state.theme = state.theme === "dark" ? "light" : "dark";
    renderTheme();
    try {
        localStorage.setItem("portfolio-theme", state.theme);
    } catch {
        // Continue using the selected theme even if persistence is unavailable.
    }
});

// Animate visible sections once. Content stays readable if motion is disabled.
if ("IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("sectionArrived");
                observer.unobserve(entry.target);
            }
        });
    });
    document.querySelectorAll(".pageSection").forEach(function (section) {
        observer.observe(section);
    });
}

// Select the form, its fields, and the feedback paragraph.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// Let our submit handler control when browser validation runs.
contactForm.noValidate = true;
document.getElementById("validateMessage").disabled = false;

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Remove spaces from the beginning and end of each entry.
    nameInput.value = nameInput.value.trim();
    emailInput.value = emailInput.value.trim();
    messageInput.value = messageInput.value.trim();

    if (!contactForm.checkValidity()) {
        formStatus.textContent =
            "Please complete all required fields and enter a valid email address.";
        formStatus.dataset.state = "error";

        contactForm.reportValidity();
        return;
    }

    formStatus.textContent =
        "Your entries are valid. This demo does not send messages.";
    formStatus.dataset.state = "success";
});

// Clear outdated feedback when the visitor edits a field.
contactForm.addEventListener("input", function () {
    formStatus.textContent = "";
    formStatus.dataset.state = "";
});
