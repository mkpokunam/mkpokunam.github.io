document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // 1. GLOBAL RESPONSIVE MOBILE NAVIGATION ENGINE
    // ==========================================================================
    const menuToggle = document.createElement("button");
    menuToggle.className = "menu-toggle";
    menuToggle.innerHTML = "<span></span><span></span><span></span>";
    
    const headerContainer = document.querySelector(".header-container");
    const navLinks = document.querySelector(".nav-links");
    
    if (headerContainer && navLinks) {
        headerContainer.insertBefore(menuToggle, navLinks);
        
        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("menu-active");
            navLinks.classList.toggle("menu-open");
        });

        // Close sidebar drawer immediately when navigation links are clicked
        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.classList.remove("menu-active");
                navLinks.classList.remove("menu-open");
            });
        });
    }

    // ==========================================================================
    // 2. GLOBAL ON-SCROLL SECTION REVEAL ANIMATIONS
    // ==========================================================================
    const revealElements = document.querySelectorAll(".scroll-reveal");
    if (revealElements.length > 0) {
        const revealObserverOptions = {
            root: null,
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("reveal-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, revealObserverOptions);

        revealElements.forEach(element => revealObserver.observe(element));
    }

    // ==========================================================================
    // 3. SPLIT SCREEN STICKY SCROLLYTELLING ENGINE (Index Page)
    // ==========================================================================
    const steps = document.querySelectorAll(".step-card");
    const images = document.querySelectorAll(".slide-img");

    if (steps.length > 0 && images.length > 0) {
        const scrollyObserverOptions = {
            root: null,
            rootMargin: "-25% 0px -25% 0px",
            threshold: 0.1
        };

        const scrollyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    steps.forEach(step => step.classList.remove("active"));
                    images.forEach(img => img.classList.remove("active"));

                    entry.target.classList.add("active");
                    const currentStep = entry.target.getAttribute("data-step");
                    const matchedImage = document.getElementById(`img-${currentStep}`);
                    if (matchedImage) matchedImage.classList.add("active");
                }
            });
        }, scrollyObserverOptions);

        steps.forEach(step => scrollyObserver.observe(step));
    }

    // ==========================================================================
    // 4. INTERACTIVE LOGISTICS DASHBOARD CONTROLLER (Index Page)
    // ==========================================================================
    const vesselItems = document.querySelectorAll(".vessel-item");
    if (vesselItems.length > 0) {
        vesselItems.forEach(item => {
            item.addEventListener("click", () => {
                vesselItems.forEach(v => v.classList.remove("active"));
                item.classList.add("active");
                console.log(`Logistics track focus swapped to target: ${item.getAttribute("data-vessel")}`);
            });
        });
    }

    // ==========================================================================
    // 5. SECURE CLIPBOARD COPY ENGINE (Index Page Footer)
    // ==========================================================================
    const phoneLink = document.getElementById('phone-link');
    if (phoneLink) {
        phoneLink.addEventListener('click', function(e) {
            e.preventDefault(); // Prevents mobile dialing apps from opening on desktop viewports
            navigator.clipboard.writeText('+2349026998901').then(() => {
                const toast = document.getElementById('copy-toast');
                if (toast) {
                    toast.classList.add('toast-visible');
                    setTimeout(() => {
                        toast.classList.remove('toast-visible');
                    }, 2000);
                }
            }).catch(err => {
                console.error('Could not copy phone text vector pipeline: ', err);
            });
        });
    }

    // ==========================================================================
    // 6. ACTIVE NAVIGATION HIGHLIGHT PIPELINE
    // ==========================================================================
    const currentPath = window.location.pathname.split("/").pop();
    document.querySelectorAll(".nav-links a").forEach(link => {
        const linkPath = link.getAttribute("href");
        if (linkPath === currentPath || (currentPath === "" && linkPath === "index.html")) {
            link.classList.add("active");
        }
    });

});

    // ==========================================================================
    // 7. SEAMLESS INTAKE FORM AJAX PROCESSING & SUCCESS POPUP ENGINE
    // ==========================================================================
    const dynamicForm = document.querySelector(".global-enquiry-form");
    
    if (dynamicForm) {
        dynamicForm.addEventListener("submit", async (event) => {
            event.preventDefault(); // Stop page from redirecting to external link
            
            const submitButton = dynamicForm.querySelector(".btn-submit");
            const originalButtonText = submitButton ? submitButton.textContent : "Submit Requirement";
            
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Transmitting Details...";
            }
            
            const formData = new FormData(dynamicForm);
            
            try {
                const response = await fetch(dynamicForm.action, {
                    method: dynamicForm.method,
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    // Beautiful Native Browser Alert Window
                    alert("Enquiry Transmitted Successfully!\n\nThank you for reaching out to MKPOKUNAM. Your requirements have been logged securely. Our on-the-ground operational coordinators will review your requirements and respond via your corporate email shortly.");
                    dynamicForm.reset(); // Clear all fields automatically
                } else {
                    const data = await response.json();
                    alert("Transmission Error: " + (data.errors ? data.errors.map(error => error.message).join(", ") : "Please verify form endpoints."));
                }
            } catch (error) {
                alert("Network Latency Warning: Could not connect to form routers. Please verify your connection status and try again.");
            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = originalButtonText;
                }
            }
        });
    }
