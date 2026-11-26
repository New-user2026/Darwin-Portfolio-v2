// Get the mouse position
document.addEventListener("mousemove", function(event) {

    // Get the horizontal and vertical coordinates
    const mouseX = event.clientX;
    const mouseY = event.clientY;

    // Update the CSS variables
    document.body.style.setProperty("--mouse-x", mouseX + "px");
    document.body.style.setProperty("--mouse-y", mouseY + "px");

});

// Select all elements with the reveal class
const revealElements = document.querySelectorAll(".reveal");

// Create an observer
const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

});

// Observe each selected element
revealElements.forEach(function(element) {
    revealObserver.observe(element);
});

// Select all website sections
const sections = document.querySelectorAll("main section");

// Select all navigation links
const navLinks = document.querySelectorAll("nav ul a");

// Observe sections as they enter the screen
const navObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            // Get the ID of the visible section
            const currentId = entry.target.getAttribute("id");

            // Remove active class from all navigation links
            navLinks.forEach(function(link) {
                link.classList.remove("active");
            });

            // Activate the matching navigation link
            const activeLink = document.querySelector(
                'nav ul a[href="#' + currentId + '"]'
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }
        }

    });

}, {
    threshold: 0.4
});

// Observe every section
sections.forEach(function(section) {
    navObserver.observe(section);
});