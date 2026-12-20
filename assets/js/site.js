// Mobile menu, gallery lightbox and history-page effects. The site works without
// JavaScript: the menu stays open, gallery images link to the full-size file and
// history content is simply shown.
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

    // ----- History page: reveal on scroll and current chapter in contents -----
    if (document.body.classList.contains("history-page") && "IntersectionObserver" in window) {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (!reduceMotion) {
            const targets = document.querySelectorAll(
                ".people, .colony, .map-figure, .pull, .evidence, .myth, .compare, .legacy-item, .timeline--history .timeline__item"
            );
            const revealer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        revealer.unobserve(entry.target);
                    }
                });
            }, { rootMargin: "0px 0px -8% 0px" });
            targets.forEach((el) => {
                el.classList.add("reveal");
                revealer.observe(el);
            });
        }

        // The plebiscite bar grows to its share when it scrolls into view
        const vote = document.querySelector(".vote");
        if (vote) {
            const voteObserver = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    vote.classList.add("is-visible");
                    voteObserver.disconnect();
                }
            }, { threshold: 0.4 });
            voteObserver.observe(vote);
        }

        // Mark the chapter being read in the "On this page" list
        const tocLinks = Array.from(document.querySelectorAll(".h-toc a"));
        const byId = new Map(tocLinks.map((a) => [a.getAttribute("href").slice(1), a]));
        const sections = tocLinks
            .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
            .filter(Boolean);
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                tocLinks.forEach((a) => a.removeAttribute("aria-current"));
                const link = byId.get(entry.target.id);
                if (link) link.setAttribute("aria-current", "true");
            });
        }, { rootMargin: "-30% 0px -60% 0px" });
        sections.forEach((s) => spy.observe(s));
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
