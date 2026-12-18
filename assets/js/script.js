/* ==========================================================================
   MMMRA Transport Service — Template Configuration & Interactions
   Edit SITE_CONFIG below to update contact details across the entire page.
   ========================================================================== */

const SITE_CONFIG = {
    brandName: "MMMRA Transport Service",
    phoneDisplay: "+63 9XX XXX XXXX",
    phoneHref: "tel:+639000000000",
    emailDisplay: "dispatch@mmmratransport.example",
    emailHref: "mailto:dispatch@mmmratransport.example",
    messengerUrl: "#quote",
    operatingHours: "Daily dispatch: 5:00 AM – 10:00 PM PHT"
};

document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("site-header");
    const scrollProgress = document.getElementById("scroll-progress");
    const navToggle = document.getElementById("nav-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileLinks = mobileDrawer ? mobileDrawer.querySelectorAll("a") : [];
    const footerYear = document.getElementById("footer-year");

    /* 1. Apply single-source contact details */
    document.querySelectorAll("[data-config-text]").forEach((el) => {
        const key = el.getAttribute("data-config-text");
        if (SITE_CONFIG[key]) {
            el.textContent = SITE_CONFIG[key];
        }
    });

    document.querySelectorAll("[data-config-href]").forEach((el) => {
        const key = el.getAttribute("data-config-href");
        if (SITE_CONFIG[key]) {
            el.setAttribute("href", SITE_CONFIG[key]);
        }
    });

    if (footerYear) {
        footerYear.textContent = String(new Date().getFullYear());
    }

    /* 2. Header border + top transit progress bar on scroll */
    const updateHeader = () => {
        if (header) {
            header.classList.toggle("is-scrolled", window.scrollY > 12);
        }
        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
            scrollProgress.style.width = `${pct}%`;
        }
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    /* 3. Scrollspy for active nav links */
    const navLinks = document.querySelectorAll(".nav-link");
    const observedSections = document.querySelectorAll("main section[id]");
    if ("IntersectionObserver" in window && navLinks.length && observedSections.length) {
        const spy = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.getAttribute("id");
                    navLinks.forEach((link) => {
                        link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
                    });
                });
            },
            { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
        );
        observedSections.forEach((section) => spy.observe(section));
    }

    /* 4. Accessible mobile navigation drawer */
    const setMenuOpen = (open) => {
        if (!navToggle || !mobileDrawer) return;
        navToggle.setAttribute("aria-expanded", String(open));
        navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        mobileDrawer.hidden = !open;
        document.body.classList.toggle("nav-open", open);
    };

    if (navToggle && mobileDrawer) {
        navToggle.addEventListener("click", () => {
            const isOpen = navToggle.getAttribute("aria-expanded") === "true";
            setMenuOpen(!isOpen);
        });

        mobileLinks.forEach((link) => {
            link.addEventListener("click", () => setMenuOpen(false));
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
                setMenuOpen(false);
                navToggle.focus();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768 && navToggle.getAttribute("aria-expanded") === "true") {
                setMenuOpen(false);
            }
        });
    }

    /* 5. Interactive Transit-Line Route Selector */
    const routeStations = document.querySelectorAll(".route-station");
    const readoutValue = document.getElementById("route-readout-value");
    const readoutCta = document.getElementById("route-readout-cta");
    const dropoffInput = document.getElementById("quote-dropoff");

    let selectedCorridor = "Metro Manila & NCR";

    routeStations.forEach((station) => {
        const btn = station.querySelector(".station-btn");
        if (!btn) return;

        btn.addEventListener("click", () => {
            routeStations.forEach((item) => {
                item.classList.remove("is-active");
                const otherBtn = item.querySelector(".station-btn");
                if (otherBtn) otherBtn.setAttribute("aria-pressed", "false");
            });

            station.classList.add("is-active");
            btn.setAttribute("aria-pressed", "true");

            const routeName = btn.getAttribute("data-route-name") || "";
            const routeLine = btn.getAttribute("data-route-line") || "";
            selectedCorridor = routeName;

            if (readoutValue) {
                readoutValue.textContent = `${routeLine} · ${routeName}`;
            }
        });
    });

    if (readoutCta) {
        readoutCta.addEventListener("click", () => {
            if (dropoffInput && selectedCorridor) {
                dropoffInput.value = selectedCorridor;
            }
        });
    }

    /* 6. Pre-select service type when clicking a Service card CTA */
    const serviceSelect = document.getElementById("quote-service");
    document.querySelectorAll("[data-select-service]").forEach((link) => {
        link.addEventListener("click", () => {
            const value = link.getAttribute("data-select-service");
            if (serviceSelect && value) {
                serviceSelect.value = value;
            }
        });
    });

    /* 7. Accessible FAQ Accordion */
    const faqTriggers = document.querySelectorAll(".faq-trigger");
    faqTriggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const panelId = trigger.getAttribute("aria-controls");
            const panel = panelId ? document.getElementById(panelId) : null;
            if (!panel) return;

            const willOpen = trigger.getAttribute("aria-expanded") !== "true";

            faqTriggers.forEach((other) => {
                const otherPanelId = other.getAttribute("aria-controls");
                const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
                other.setAttribute("aria-expanded", "false");
                if (otherPanel) otherPanel.hidden = true;
            });

            trigger.setAttribute("aria-expanded", String(willOpen));
            panel.hidden = !willOpen;
        });
    });

    /* 8. Quote / Booking Inquiry Form with full validation & states */
    const form = document.getElementById("quote-form");
    const submitBtn = document.getElementById("quote-submit");
    const statusBox = document.getElementById("quote-status");
    const statusTitle = document.getElementById("quote-status-title");
    const statusText = document.getElementById("quote-status-text");
    const copyBtn = document.getElementById("copy-summary-btn");
    const resetBtn = document.getElementById("new-inquiry-btn");

    let latestSummary = "";

    const setFieldError = (input, message) => {
        const wrapper = input.closest(".field");
        if (!wrapper) return;
        const errorEl = wrapper.querySelector(".field-error");
        wrapper.classList.toggle("has-error", Boolean(message));
        input.setAttribute("aria-invalid", message ? "true" : "false");
        if (errorEl) errorEl.textContent = message || "";
    };

    const validateForm = () => {
        if (!form) return false;
        let isValid = true;

        const nameInput = form.elements.name;
        const contactInput = form.elements.contact;
        const pickupInput = form.elements.pickup;
        const dropoffField = form.elements.dropoff;
        const dateInput = form.elements.date;

        if (!nameInput.value.trim()) {
            setFieldError(nameInput, "Please enter your name or company.");
            isValid = false;
        } else {
            setFieldError(nameInput, "");
        }

        if (!contactInput.value.trim() || contactInput.value.trim().length < 7) {
            setFieldError(contactInput, "Enter a valid mobile number or email address.");
            isValid = false;
        } else {
            setFieldError(contactInput, "");
        }

        if (!pickupInput.value.trim()) {
            setFieldError(pickupInput, "Please provide a pickup location.");
            isValid = false;
        } else {
            setFieldError(pickupInput, "");
        }

        if (!dropoffField.value.trim()) {
            setFieldError(dropoffField, "Please provide a destination.");
            isValid = false;
        } else {
            setFieldError(dropoffField, "");
        }

        if (!dateInput.value) {
            setFieldError(dateInput, "Choose a preferred trip or dispatch date.");
            isValid = false;
        } else {
            setFieldError(dateInput, "");
        }

        return isValid;
    };

    if (form) {
        form.querySelectorAll("input, select, textarea").forEach((input) => {
            input.addEventListener("input", () => setFieldError(input, ""));
            input.addEventListener("change", () => setFieldError(input, ""));
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!statusBox || !submitBtn) return;

            if (!validateForm()) {
                statusBox.hidden = false;
                statusBox.className = "form-status is-error";
                if (statusTitle) statusTitle.textContent = "Please check the highlighted fields.";
                if (statusText) statusText.textContent = "Fill in all required trip details before requesting a quote.";
                if (copyBtn) copyBtn.hidden = true;
                if (resetBtn) resetBtn.hidden = true;
                return;
            }

            const originalLabel = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = "Preparing inquiry...";
            statusBox.hidden = true;

            window.setTimeout(() => {
                const refCode = `MMMRA-${String(Date.now()).slice(-5)}`;
                const data = new FormData(form);

                latestSummary = [
                    `${SITE_CONFIG.brandName} — Quote Inquiry (${refCode})`,
                    `Service: ${data.get("service")}`,
                    `Name: ${data.get("name")}`,
                    `Contact: ${data.get("contact")}`,
                    `Pickup: ${data.get("pickup")}`,
                    `Drop-off: ${data.get("dropoff")}`,
                    `Date: ${data.get("date")}`,
                    data.get("details") ? `Notes: ${data.get("details")}` : ""
                ]
                    .filter(Boolean)
                    .join("\n");

                submitBtn.disabled = false;
                submitBtn.textContent = originalLabel;

                statusBox.hidden = false;
                statusBox.className = "form-status is-success";
                if (statusTitle) statusTitle.textContent = `Inquiry ready (${refCode})`;
                if (statusText) {
                    statusText.textContent =
                        "Template mode: copy your summary below and paste it into Messenger, SMS, or email to confirm your booking with dispatch.";
                }
                if (copyBtn) copyBtn.hidden = false;
                if (resetBtn) resetBtn.hidden = false;
                statusBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }, 350);
        });
    }

    if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
            if (!latestSummary) return;
            try {
                await navigator.clipboard.writeText(latestSummary);
                const prev = copyBtn.textContent;
                copyBtn.textContent = "Summary copied";
                window.setTimeout(() => {
                    copyBtn.textContent = prev;
                }, 1800);
            } catch {
                copyBtn.textContent = "Select & copy manually";
            }
        });
    }

    if (resetBtn && form && statusBox) {
        resetBtn.addEventListener("click", () => {
            form.reset();
            form.querySelectorAll(".field.has-error").forEach((el) => el.classList.remove("has-error"));
            form.querySelectorAll(".field-error").forEach((el) => {
                el.textContent = "";
            });
            statusBox.hidden = true;
            latestSummary = "";
            const firstInput = form.elements.name;
            if (firstInput) firstInput.focus();
        });
    }
});
