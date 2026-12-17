// Mobile menu and gallery lightbox. The site works without JavaScript:
// the menu stays open and gallery images link to the full-size file.
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
    // ----- Mobile menu -----
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("site-nav");
    if (toggle && nav) {
        const setOpen = (open) => {
            toggle.setAttribute("aria-expanded", String(open));
            nav.dataset.open = String(open);
        };
        setOpen(false);
        toggle.addEventListener("click", () => {
            setOpen(toggle.getAttribute("aria-expanded") !== "true");
        });
        nav.addEventListener("click", (event) => {
            if (event.target.closest("a")) setOpen(false);
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
                setOpen(false);
                toggle.focus();
            }
        });
    }

    // ----- Gallery lightbox -----
    const dialog = document.querySelector(".lightbox");
    const links = Array.from(document.querySelectorAll(".gallery__open"));
    if (!dialog || !links.length || typeof dialog.showModal !== "function") return;

    const image = dialog.querySelector(".lightbox__image");
    const caption = dialog.querySelector(".lightbox__caption");
    const counter = dialog.querySelector(".lightbox__counter");
    let index = 0;
    let opener = null;

    const show = (i) => {
        index = (i + links.length) % links.length;
        const link = links[index];
        const thumb = link.querySelector("img");
        image.src = link.getAttribute("href");
        image.alt = thumb.alt;
        caption.textContent = link.closest("figure").querySelector("figcaption").textContent.trim();
        counter.textContent = `${index + 1} of ${links.length}`;
    };

    links.forEach((link, i) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            opener = link;
            show(i);
            dialog.showModal();
        });
    });

    dialog.querySelector("[data-action='prev']").addEventListener("click", () => show(index - 1));
    dialog.querySelector("[data-action='next']").addEventListener("click", () => show(index + 1));
    dialog.querySelector("[data-action='close']").addEventListener("click", () => dialog.close());

    dialog.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") show(index - 1);
        if (event.key === "ArrowRight") show(index + 1);
    });

    // Click on the dark backdrop closes it
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog || event.target.classList.contains("lightbox__frame")) dialog.close();
    });

    dialog.addEventListener("close", () => {
        image.removeAttribute("src");
        if (opener) opener.focus();
    });
});
