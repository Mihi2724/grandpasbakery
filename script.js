
document.addEventListener("DOMContentLoaded", function () {

    // YOUR BAKERY WHATSAPP NUMBER
    const whatsappNumber = "91XXXXXXXXXX";

    // DEFAULT ORDER MESSAGE
    const defaultMessage =
        "Hi Grandpa's Bakery! I would love to know your menu and place an order.";

    const whatsappLink =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(defaultMessage);

    // Connect all order buttons
    document.querySelectorAll(
        ".contact-button, .nav-button"
    ).forEach(button => {

        button.href = whatsappLink;
        button.target = "_blank";
        button.rel = "noopener noreferrer";

    });

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

    // Scroll reveal animations
    const elements = document.querySelectorAll(
        ".menu-card, .about-image, .about-content, .menu-heading"
    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, { threshold: 0.15 });

    elements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });

    // Footer year
    const footer = document.querySelector(".footer-bottom");

    if (footer) {
        footer.textContent =
            `© ${new Date().getFullYear()} Grandpa's Bakery. Made with love.`;
    }

});
