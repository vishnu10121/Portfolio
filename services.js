const certificateItems = document.querySelectorAll(".skills-category");

certificateItems.forEach((category, categoryIndex) => {
    category.style.setProperty("--category-delay", `${categoryIndex * 90}ms`);

    category.querySelectorAll(".skill").forEach((skill, skillIndex) => {
        skill.style.setProperty("--skill-delay", `${skillIndex * 55}ms`);
    });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
    });
}, { threshold: 0.12 });

certificateItems.forEach((category) => {
    revealObserver.observe(category);
});
