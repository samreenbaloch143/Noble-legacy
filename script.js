/* =========================
   SHORTCUT FUNCTIONS
========================= */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* =========================
   MOBILE NAVIGATION
========================= */

const navToggle = $(".nav-toggle");
const navMenu = $(".nav-menu");

if (navToggle && navMenu) {

    navToggle.setAttribute("aria-expanded", "false");

    const closeOpenDropdowns = () => {
        $$(".dropdown.open").forEach((dropdown) => {
            dropdown.classList.remove("open");
            const toggle = dropdown.querySelector(":scope > a");
            if (toggle) {
                toggle.setAttribute("aria-expanded", "false");
            }
        });
    };

    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");
        navToggle.setAttribute("aria-expanded", String(isOpen));

        if (!isOpen) {
            closeOpenDropdowns();
        }
    });

    $$(".nav-menu a").forEach((link) => {

        link.addEventListener("click", (event) => {
            const dropdown = link.parentElement;
            const isDropdownToggle = dropdown.classList.contains("dropdown");
            const isMobile = window.matchMedia("(max-width: 980px)").matches;

            if (isDropdownToggle && isMobile) {
                event.preventDefault();
                link.parentElement.classList.toggle("open");
                link.setAttribute(
                    "aria-expanded",
                    String(link.parentElement.classList.contains("open"))
                );
                return;
            }

            navMenu.classList.remove("active");
            navToggle.setAttribute("aria-expanded", "false");
            closeOpenDropdowns();
        });

    });

}

/* =========================
   NOBEL CATEGORIES DATA
========================= */

const categories = [
    {
        title: "Physics",
        description:
            "Recognizes discoveries and theories that explain the laws of nature and the universe.",
        purpose:
            "To honor major contributions to physical science.",
        winners:
            "Albert Einstein, Abdus Salam, Niels Bohr"
    },
    {
        title: "Chemistry",
        description:
            "Honors research in chemical science, molecular structures, reactions, and materials.",
        purpose:
            "To recognize breakthroughs in chemistry and applied science.",
        winners:
            "Marie Curie, Linus Pauling, Dorothy Hodgkin"
    },
    {
        title: "Physiology or Medicine",
        description:
            "Awards discoveries that improve understanding of life, disease, and medical treatment.",
        purpose:
            "To celebrate medical breakthroughs that benefit humanity.",
        winners:
            "Alexander Fleming, Tu Youyou, Robert Koch"
    },
    {
        title: "Literature",
        description:
            "Recognizes outstanding literary work with idealistic, cultural, or artistic value.",
        purpose:
            "To honor writers whose words influence society.",
        winners:
            "Ernest Hemingway, Gabriel García Márquez, Toni Morrison"
    },
    {
        title: "Peace",
        description:
            "Awards efforts to promote peace, human rights, diplomacy, and social justice.",
        purpose:
            "To honor individuals or groups working for peace.",
        winners:
            "Malala Yousafzai, Martin Luther King Jr., Mother Teresa"
    },
    {
        title: "Economic Sciences",
        description:
            "Recognizes contributions to economics, development, welfare, markets, and decision-making.",
        purpose:
            "To honor important work in economic research.",
        winners:
            "Amartya Sen, Elinor Ostrom, Paul Krugman"
    }
];

/* =========================
   DISPLAY CATEGORY CARDS
========================= */

if ($("#categoryCards")) {
    $("#categoryCards").innerHTML = categories
        .map((category) => {
            return `
                <article class="card reveal">
                    <div class="card-content">
                        <h3>${category.title}</h3>
                        <p><strong>Description:</strong> ${category.description}</p>
                        <p><strong>Purpose:</strong> ${category.purpose}</p>
                        <p><strong>Notable Winners:</strong> ${category.winners}</p>
                    </div>
                </article>
            `;
        })
        .join("");
}

/* =========================
   NOBEL WINNERS DATA
========================= */

const winners = [

    {
        name: "Abdus Salam",
        country: "Pakistan",
        category: "Physics",
        year: "1979",
        image: "images/Abdussalam.jpg",
        bio: "Pakistani theoretical physicist and the first Pakistani Nobel Prize winner.",
        reason: "Electroweak unification theory."
    },

    {
        name: "Malala Yousafzai",
        country: "Pakistan",
        category: "Peace",
        year: "2014",
        image: "images/Malalayousafzai.jpg",
        bio: "Education activist and the youngest Nobel laureate in history.",
        reason: "Struggle for children's rights and education."
    },

    {
        name: "Albert Einstein",
        country: "Germany",
        category: "Physics",
        year: "1921",
        image: "images/Albert Einstein.jpg",
        bio: "Theoretical physicist whose work transformed modern science.",
        reason: "Photoelectric effect and theoretical physics."
    },

    {
        name: "Marie Curie",
        country: "Poland / France",
        category: "Chemistry",
        year: "1911",
        image: "images/MarieCurie.jpg",
        bio: "Pioneer of radioactivity and the first person to win two Nobel Prizes.",
        reason: "Discovery of radium and polonium."
    },

    {
        name: "Alexander Fleming",
        country: "United Kingdom",
        category: "Physiology or Medicine",
        year: "1945",
        image: "images/AlexanderFleming.jpg",
        bio: "Scottish physician and microbiologist.",
        reason: "Discovery of penicillin."
    },

    {
        name: "Ernest Hemingway",
        country: "United States",
        category: "Literature",
        year: "1954",
        image: "https://upload.wikimedia.org/wikipedia/commons/2/28/ErnestHemingway.jpg",
        bio: "American novelist and short-story writer.",
        reason: "Mastery of narrative art."
    },

    {
        name: "Mother Teresa",
        country: "India",
        category: "Peace",
        year: "1979",
        image: "https://upload.wikimedia.org/wikipedia/commons/d/d6/Mother_Teresa_1.jpg",
        bio: "Humanitarian known for serving the poor and sick.",
        reason: "Humanitarian service."
    },

    {
        name: "Amartya Sen",
        country: "India",
        category: "Economic Sciences",
        year: "1998",
        image: "images/AmartyaSen.jpg",
        bio: "Economist known for welfare economics and poverty research.",
        reason: "Contributions to welfare economics."
    }

];

const laureateSidebar = document.createElement("aside");
laureateSidebar.className = "laureate-sidebar";
laureateSidebar.setAttribute("aria-label", "Selected Nobel laureates");

const sidebarLaureates = winners
    .map(
        (winner) => `
            <a class="laureate-sidebar__item" href="gallery.html">
                <span class="laureate-sidebar__name">${winner.name}</span>
                <span class="laureate-sidebar__detail">${winner.category} · ${winner.year}</span>
            </a>
        `
    )
    .join("");

const duplicateSidebarLaureates = winners
    .map(
        (winner) => `
            <a class="laureate-sidebar__item" href="gallery.html" tabindex="-1">
                <span class="laureate-sidebar__name">${winner.name}</span>
                <span class="laureate-sidebar__detail">${winner.category} · ${winner.year}</span>
            </a>
        `
    )
    .join("");

laureateSidebar.innerHTML = `
    <h2 class="laureate-sidebar__title">Featured Laureates</h2>
    <p class="laureate-sidebar__note">A selected group of Nobel winners</p>
    <div class="laureate-sidebar__viewport">
        <div class="laureate-sidebar__track">
            <div class="laureate-sidebar__group">${sidebarLaureates}</div>
            <div class="laureate-sidebar__group" aria-hidden="true">${duplicateSidebarLaureates}</div>
        </div>
    </div>
`;

const siteHeader = document.querySelector(".site-header");
if (siteHeader) {
    siteHeader.insertAdjacentElement("afterend", laureateSidebar);
} else {
    document.body.appendChild(laureateSidebar);
}

const laureateSidebarTrack = laureateSidebar.querySelector(
    ".laureate-sidebar__track"
);
let laureateSidebarResumeTimer;

laureateSidebar.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch") return;

    window.clearTimeout(laureateSidebarResumeTimer);
    laureateSidebarTrack.style.animationPlayState = "paused";
});

const resumeLaureateSidebar = (event) => {
    if (event.pointerType !== "touch") return;

    laureateSidebarResumeTimer = window.setTimeout(() => {
        laureateSidebarTrack.style.animationPlayState = "";
    }, 2500);
};

laureateSidebar.addEventListener("pointerup", resumeLaureateSidebar);
laureateSidebar.addEventListener("pointercancel", resumeLaureateSidebar);

const isGalleryPage = window.location.pathname.toLowerCase().endsWith(
    "gallery.html"
);
const carouselSlides = [
    {
        image: "images/nobel.jpg",
        alt: "Nobel Prize medal",
    },
    {
        image: "images/MarieCurie.jpg",
        alt: "Marie Curie, Nobel laureate in Physics and Chemistry",
    },
    {
        image: "images/Malalayousafzai.jpg",
        alt: "Malala Yousafzai, Nobel Peace Prize laureate",
    },
];

const siteCarousel = document.createElement("section");
siteCarousel.className = "site-carousel";
siteCarousel.setAttribute("aria-label", "Featured Nobel Prize photos");
siteCarousel.innerHTML = `
    <div class="site-carousel__slides">
        ${carouselSlides
            .map(
                (slide, index) => `
                    <figure
                        class="site-carousel__slide${index === 0 ? " is-active" : ""}"
                        aria-hidden="${index !== 0}"
                    >
                        <img src="${slide.image}" alt="${slide.alt}" decoding="async">
                    </figure>
                `
            )
            .join("")}
    </div>
    <button
        class="site-carousel__control site-carousel__control--previous"
        type="button"
        aria-label="Previous photo"
    >‹</button>
    <button
        class="site-carousel__control site-carousel__control--next"
        type="button"
        aria-label="Next photo"
    >›</button>
    <div class="site-carousel__indicators" role="group" aria-label="Choose a photo">
        ${carouselSlides
            .map(
                (_, index) => `
                    <button
                        class="site-carousel__indicator${index === 0 ? " is-active" : ""}"
                        type="button"
                        aria-label="Show photo ${index + 1}"
                        aria-pressed="${index === 0}"
                        data-slide-index="${index}"
                    ></button>
                `
            )
            .join("")}
    </div>
    <span class="site-carousel__status" aria-live="polite" aria-atomic="true"></span>
`;

if (isGalleryPage) {
    const mainContent = document.querySelector("main");
    if (!mainContent) {
        throw new Error(
            "Cannot add the photo carousel: gallery main content is missing."
        );
    }
    mainContent.insertAdjacentElement("afterbegin", siteCarousel);
}

const carouselFigures = Array.from(
    siteCarousel.querySelectorAll(".site-carousel__slide")
);
const carouselIndicators = Array.from(
    siteCarousel.querySelectorAll(".site-carousel__indicator")
);
const carouselStatus = siteCarousel.querySelector(".site-carousel__status");
let activeCarouselSlide = 0;
let carouselTimer;
let carouselResumeTimer;

function showCarouselSlide(index) {
    activeCarouselSlide =
        (index + carouselFigures.length) % carouselFigures.length;

    carouselFigures.forEach((figure, slideIndex) => {
        const isActive = slideIndex === activeCarouselSlide;
        figure.classList.toggle("is-active", isActive);
        figure.setAttribute("aria-hidden", String(!isActive));
        carouselIndicators[slideIndex].classList.toggle("is-active", isActive);
        carouselIndicators[slideIndex].setAttribute(
            "aria-pressed",
            String(isActive)
        );
    });

    carouselStatus.textContent =
        `Photo ${activeCarouselSlide + 1} of ${carouselFigures.length}: ` +
        carouselSlides[activeCarouselSlide].alt;
}

function stopCarousel() {
    window.clearInterval(carouselTimer);
    carouselTimer = undefined;
}

function startCarousel() {
    if (
        !isGalleryPage ||
        carouselTimer ||
        document.hidden ||
        siteCarousel.matches(":hover") ||
        siteCarousel.contains(document.activeElement) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    carouselTimer = window.setInterval(() => {
        showCarouselSlide(activeCarouselSlide + 1);
    }, 5000);
}

function restartCarouselAfterInteraction() {
    stopCarousel();
    window.clearTimeout(carouselResumeTimer);
    carouselResumeTimer = window.setTimeout(startCarousel, 2500);
}

siteCarousel
    .querySelector(".site-carousel__control--previous")
    .addEventListener("click", () => {
        showCarouselSlide(activeCarouselSlide - 1);
    });
siteCarousel
    .querySelector(".site-carousel__control--next")
    .addEventListener("click", () => {
        showCarouselSlide(activeCarouselSlide + 1);
    });
carouselIndicators.forEach((indicator) => {
    indicator.addEventListener("click", () => {
        showCarouselSlide(Number(indicator.dataset.slideIndex));
    });
});
siteCarousel.addEventListener("mouseenter", stopCarousel);
siteCarousel.addEventListener("mouseleave", startCarousel);
siteCarousel.addEventListener("focusin", stopCarousel);
siteCarousel.addEventListener("focusout", (event) => {
    if (!siteCarousel.contains(event.relatedTarget)) {
        startCarousel();
    }
});
siteCarousel.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") {
        stopCarousel();
    }
});
siteCarousel.addEventListener(
    "pointerup",
    (event) => {
        if (event.pointerType === "touch") {
            restartCarouselAfterInteraction();
        }
    }
);
siteCarousel.addEventListener(
    "pointercancel",
    (event) => {
        if (event.pointerType === "touch") {
            restartCarouselAfterInteraction();
        }
    }
);
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        stopCarousel();
    } else {
        startCarousel();
    }
});
startCarousel();

/* =========================
   WINNER CARD TEMPLATE
========================= */

function createWinnerCard(winner, index) {
    return `
        <article class="card reveal show">
            <img src="${winner.image}" alt="${winner.name}" loading="lazy" decoding="async">

            <div class="card-content">
                <h3>${winner.name}</h3>

                <p><strong>Country:</strong> ${winner.country}</p>
                <p><strong>Category:</strong> ${winner.category}</p>
                <p><strong>Award Year:</strong> ${winner.year}</p>

                <p>${winner.bio}</p>

                <button class="btn btn-primary read-more" data-index="${index}">
                    Read More
                </button>
            </div>
        </article>
    `;
}

/* =========================
   DISPLAY WINNERS
========================= */

function displayWinners(data) {
    const winnerCards = $("#winnerCards");

    if (!winnerCards) return;

    winnerCards.innerHTML =
        data.map((winner, index) => createWinnerCard(winner, index)).join("") ||
        "<p>No winners found.</p>";

    $$(".read-more").forEach((button) => {
        button.addEventListener("click", () => {
            openWinnerModal(data[button.dataset.index]);
        });
    });
}

/* =========================
   SEARCH AND FILTER WINNERS
========================= */

function filterWinners() {
    const searchValue = $("#winnerSearch").value.toLowerCase();
    const selectedCategory = $("#categoryFilter").value;
    const selectedYear = $("#yearFilter").value;

    const filteredWinners = winners.filter((winner) => {
        const matchesSearch =
            winner.name.toLowerCase().includes(searchValue) ||
            winner.country.toLowerCase().includes(searchValue) ||
            winner.category.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" || 
            winner.category === selectedCategory;

        const matchesYear =
            !selectedYear || winner.year === selectedYear;

        return matchesSearch && matchesCategory && matchesYear;
    });

    displayWinners(filteredWinners);
}

/* =========================
   WINNERS PAGE FUNCTIONALITY
========================= */

if ($("#winnerCards")) {
    displayWinners(winners);

    $("#winnerSearch").addEventListener("input", filterWinners);
    $("#categoryFilter").addEventListener("change", filterWinners);
    $("#yearFilter").addEventListener("input", filterWinners);
}

/* =========================
   FEATURED WINNERS ON HOME PAGE
========================= */

if ($("#featuredWinners")) {
    $("#featuredWinners").innerHTML = winners
        .slice(0, 3)
        .map((winner, index) => createWinnerCard(winner, index))
        .join("");
}

/* =========================
   OPEN WINNER MODAL
========================= */

function openWinnerModal(winner) {
    const winnerModal = $("#winnerModal");
    const modalBody = $("#modalBody");

    if (!winnerModal || !modalBody) return;

    modalBody.innerHTML = `
        <img
            src="${winner.image}"
            alt="${winner.name}"
            style="border-radius: 15px; max-height: 360px; object-fit: cover; margin-bottom: 20px;"
        >

        <h2>${winner.name}</h2>

        <p><strong>Country:</strong> ${winner.country}</p>
        <p><strong>Category:</strong> ${winner.category}</p>
        <p><strong>Award Year:</strong> ${winner.year}</p>
        <p><strong>Biography:</strong> ${winner.bio}</p>
        <p><strong>Reason:</strong> ${winner.reason}</p>
    `;

    winnerModal.classList.add("active");
}

/* =========================
   CLOSE WINNER MODAL
========================= */

const modalClose = $(".modal-close");
const winnerModal = $("#winnerModal");

if (modalClose && winnerModal) {
    modalClose.addEventListener("click", () => {
        winnerModal.classList.remove("active");
    });

    winnerModal.addEventListener("click", (event) => {
        if (event.target === winnerModal) {
            winnerModal.classList.remove("active");
        }
    });
}

/* =========================
   FAQ DATA
========================= */

const faqs = [
    {
        question: "What is the Nobel Prize?",
        answer:
            "The Nobel Prize is an international award given to people and organizations for outstanding contributions to humanity."
    },
    {
        question: "Who created the Nobel Prize?",
        answer:
            "The Nobel Prize was created through the will of Alfred Nobel, a Swedish inventor, chemist, engineer, and businessman."
    },
    {   
        question: "When were the first Nobel Prizes awarded?",
        answer:
            "The first Nobel Prizes were awarded in 1901."
    },
    {
        question: "How many Nobel Prize categories are there?",
        answer:
            "There are six categories: Physics, Chemistry, Physiology or Medicine, Literature, Peace, and Economic Sciences."
    },
    {
        question: "Can anyone nominate someone for a Nobel Prize?",
        answer:
            "No. Only qualified nominators invited by Nobel institutions can submit nominations."
    }
];

/* =========================
   DISPLAY FAQS
========================= */

if ($("#faqList")) {
    $("#faqList").innerHTML = faqs
        .map((faq) => {
            return `
                <div class="faq-item">
                    <div class="faq-question">
                        ${faq.question}
                    </div>

                    <div class="faq-answer">
                        <p>${faq.answer}</p>
                    </div>
                </div>
            `;
        })
        .join("");

    $$(".faq-item").forEach((item) => {
        item.addEventListener("click", () => {
            item.classList.toggle("active");
        });
    });
}

/* =========================
   COUNTER ANIMATION
========================= */

const counters = $$(".counter");

function startCounter(counter) {
    const target = counter.dataset.startYear
        ? new Date().getFullYear() - Number(counter.dataset.startYear)
        : Number(counter.dataset.target);

    let current = 0;
    const increment = Math.ceil(target / 100);

    function updateCounter() {
        current += increment;

        if (current >= target) {
            counter.textContent = target;
        } else {
            counter.textContent = current;
            requestAnimationFrame(updateCounter);
        }
    }

    updateCounter();
}

if (counters.length > 0) {
    counters.forEach((counter) => {
        startCounter(counter);
    });
}

/* =========================
   CONTACT FORM
========================= */

if ($("#contactForm")) {

    $("#contactForm").addEventListener("submit", (event) => {

        event.preventDefault();

        $("#formMessage").textContent =
            "Thanks for your feedback. This demo form does not send messages.";

        $("#contactForm").reset();

    });

}

/* =========================
   SCROLL TO TOP BUTTON
========================= */

const scrollTopButton = document.createElement("button");

scrollTopButton.className = "scroll-top";
scrollTopButton.innerHTML = "↑";

document.body.appendChild(scrollTopButton);

window.addEventListener("scroll", () => {

    scrollTopButton.style.display =
        window.scrollY > 400 ? "block" : "none";

});

scrollTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

/* =========================
   REVEAL ANIMATION
========================= */

const revealElements = $$(".reveal");

function revealOnScroll() {

    revealElements.forEach((element) => {

        const elementTop =
            element.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;

        if (elementTop < windowHeight - 100) {
            element.classList.add("show");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* =========================
   ROTATING QUOTES
========================= */

const quotes = document.querySelectorAll('.quote-box');

if (quotes.length > 0) {

    let currentQuote = 0;

    setInterval(() => {

        quotes[currentQuote].classList.remove('active-quote');

        currentQuote++;

        if (currentQuote >= quotes.length) {
            currentQuote = 0;
        }

        quotes[currentQuote].classList.add('active-quote');

    }, 5000);

}

/* =========================
   NOBEL BUDDY CHAT
========================= */

const nobelRobotIcon = `
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <path d="M32 8v7" stroke="#120b03" stroke-width="4" stroke-linecap="round"/>
        <circle cx="32" cy="7" r="4" fill="#fff"/>
        <path d="M10 28a7 7 0 0 1 7-7h30a7 7 0 0 1 7 7v19a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8V28Z" fill="#fff" stroke="#120b03" stroke-width="3"/>
        <path d="M10 33H6v10h4m44-10h4v10h-4" fill="#d8af62" stroke="#120b03" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="23" cy="36" r="4" fill="#120b03"/>
        <circle cx="41" cy="36" r="4" fill="#120b03"/>
        <path d="M25 46c4 4 10 4 14 0" fill="none" stroke="#120b03" stroke-width="3" stroke-linecap="round"/>
        <path d="m51 16 1.8 3.7 4.2.6-3 2.9.7 4.2-3.7-2-3.7 2 .7-4.2-3-2.9 4.2-.6L51 16Z" fill="#d8af62"/>
    </svg>
`;

const nobelChatWidget = document.createElement("div");
nobelChatWidget.className = "nobel-chat";
nobelChatWidget.innerHTML = `
    <section class="chat-panel" id="nobelChatPanel" aria-label="Nobel Buddy chat" aria-hidden="true">
        <header class="chat-header">
            <div class="chat-avatar">${nobelRobotIcon}</div>
            <div class="chat-heading">
                <strong>Nobel Buddy</strong>
                <span>Your little Nobel Prize guide</span>
            </div>
            <button class="chat-close" type="button" aria-label="Close chat">×</button>
        </header>
        <div class="chat-log" role="log" aria-live="polite" aria-relevant="additions"></div>
        <div class="chat-suggestions" aria-label="Suggested questions">
            <button type="button" data-question="What are the Nobel Prize categories?">Prize categories</button>
            <button type="button" data-question="Who was Alfred Nobel?">Alfred Nobel</button>
            <button type="button" data-question="How are laureates selected?">How prizes are chosen</button>
        </div>
        <form class="chat-form">
            <input type="text" maxlength="300" autocomplete="off" placeholder="Ask about the Nobel Prize..." aria-label="Ask Nobel Buddy a question" required>
            <button class="chat-send" type="submit" aria-label="Send question">↑</button>
        </form>
        <p class="chat-note">
            Built-in guide: your question is not sent to a server.
            <a href="https://www.nobelprize.org/" target="_blank" rel="noopener noreferrer">Official records</a>
        </p>
    </section>
    <button class="chat-toggle" type="button" aria-label="Ask Nobel Buddy" aria-controls="nobelChatPanel" aria-expanded="false">
        ${nobelRobotIcon}
    </button>
`;

document.body.appendChild(nobelChatWidget);

const nobelChatToggle = nobelChatWidget.querySelector(".chat-toggle");
const nobelChatPanel = nobelChatWidget.querySelector(".chat-panel");
const nobelChatClose = nobelChatWidget.querySelector(".chat-close");
const nobelChatLog = nobelChatWidget.querySelector(".chat-log");
const nobelChatForm = nobelChatWidget.querySelector(".chat-form");
const nobelChatInput = nobelChatWidget.querySelector(".chat-form input");
const nobelChatSuggestions = nobelChatWidget.querySelector(".chat-suggestions");

function addNobelChatMessage(message, sender) {
    const line = document.createElement("div");
    line.className = `chat-line ${sender}`;

    const bubble = document.createElement("p");
    bubble.className = "chat-bubble";
    bubble.textContent = message;

    line.appendChild(bubble);
    nobelChatLog.appendChild(line);
    nobelChatLog.scrollTop = nobelChatLog.scrollHeight;
}

function getNobelBuddyReply(question) {
    const text = question.toLowerCase().replace(/[’']/g, "");
    const currentInfo = /\b(latest|current|today|this year|202[4-9]|winner of \d{4})\b/.test(text);

    if (currentInfo) {
        return "I do not have live laureate updates. For the latest announcements, check the official Nobel Prize website linked in the footer.";
    }

    if (/\b(alfred|founder|inventor|who created|who founded|nobel ka founder|nobel kis ne|nobel kaun|nobel kon)\b/.test(text)) {
        return "Alfred Nobel was a Swedish chemist, engineer and inventor, born in Stockholm in 1833. In his 1895 will, he set aside his fortune to establish prizes for work benefiting humanity.";
    }

    if (/\b(economic|economics|1968|1969|riksbank)\b/.test(text)) {
        return "The Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel was established in 1968 and first awarded in 1969. It was created by Sweden's central bank, not named among the original prizes in Alfred Nobel's will.";
    }

    if (/\b(category|categories|fields|how many prizes|six awards|six types|kitni categories)\b/.test(text)) {
        return "There are six Nobel Prize fields: Physics, Chemistry, Physiology or Medicine, Literature, Peace, and Economic Sciences. The Economic Sciences prize is a separate memorial prize established in 1968.";
    }

    if (/\b(select|selected|selection|chosen|choose|nomination|nominations|nominated|nominate|how.*win|kaise.*(choose|select|chun))\b/.test(text)) {
        return "Qualified nominators submit candidates. Nobel committees review the nominations and consult experts, then the prize-awarding institutions choose the laureates. Self-nominations are not accepted.";
    }

    if (/\b(ceremony|ceremonies|presented|december|dec 10|10 december|award day|nobel day)\b/.test(text)) {
        return "Nobel Prizes are presented on 10 December, the anniversary of Alfred Nobel's death. The Peace Prize ceremony is held in Oslo; the other Nobel Prize ceremonies take place in Stockholm.";
    }

    if (/\b(peace prize|nobel peace|oslo|peace laureate)\b/.test(text)) {
        return "The Nobel Peace Prize is awarded in Oslo, Norway. Malala Yousafzai and Kailash Satyarthi shared the 2014 Peace Prize for their work for children's rights.";
    }

    const laureate = winners.find((winner) => text.includes(winner.name.toLowerCase()));
    if (laureate) {
        return `${laureate.name} received the Nobel Prize in ${laureate.category} in ${laureate.year}. ${laureate.bio}`;
    }

    if (/\b(laureate|laureates|winners|winner|recipients|who won)\b/.test(text)) {
        const names = winners.slice(0, 5).map((winner) => winner.name).join(", ");
        return `Some laureates featured in this guide are ${names}. This is a selection, not a complete or live laureate list—open the Gallery page to explore them.`;
    }

    if (/\b(money|amount|cash|prize sum|how much)\b/.test(text)) {
        return "The prize amount can change over time. Check the official Nobel Prize website for the current amount and award details.";
    }

    if (/\b(when|year|first|began|begin|started|start|1901|kab.*shuru)\b/.test(text)) {
        return "The first Nobel Prizes were awarded in 1901, five years after Alfred Nobel's death. The original awards recognized Physics, Chemistry, Physiology or Medicine, Literature, and Peace.";
    }

    if (/\b(where|location|stockholm|sweden|kahan)\b/.test(text)) {
        return "The Nobel Prize ceremonies are held in Stockholm, Sweden, except for the Peace Prize ceremony, which takes place in Oslo, Norway. Alfred Nobel was born in Stockholm.";
    }

    if (/\b(why|purpose|humanity|what is the nobel prize|meaning|nobel prize kya hai)\b/.test(text)) {
        return "The Nobel Prize recognizes people and organizations whose work has brought significant benefit to humanity, across science, literature, peace, and economic sciences.";
    }

    return "I can help with Alfred Nobel, the prize's history, its six fields, laureates, nominations, and ceremonies. Try asking about one of those topics, or browse the About, Categories, and Gallery pages.";
}

function sendNobelBuddyQuestion(question) {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
        return;
    }

    addNobelChatMessage(trimmedQuestion, "user");
    addNobelChatMessage(getNobelBuddyReply(trimmedQuestion), "bot");
    nobelChatSuggestions.classList.add("is-hidden");
    nobelChatInput.value = "";
    nobelChatInput.focus();
}

function setNobelChatOpen(isOpen) {
    nobelChatWidget.classList.toggle("open", isOpen);
    nobelChatToggle.setAttribute("aria-expanded", String(isOpen));
    nobelChatPanel.setAttribute("aria-hidden", String(!isOpen));

    if (isOpen && window.matchMedia("(min-width: 601px)").matches) {
        nobelChatInput.focus();
    }
}

addNobelChatMessage(
    "Hi! I'm Nobie, your Nobel Prize guide. Ask me about Alfred Nobel, prize categories, laureates, or how the awards work.",
    "bot"
);

nobelChatToggle.addEventListener("click", () => {
    setNobelChatOpen(!nobelChatWidget.classList.contains("open"));
});

nobelChatClose.addEventListener("click", () => {
    setNobelChatOpen(false);
    nobelChatToggle.focus();
});

nobelChatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    sendNobelBuddyQuestion(nobelChatInput.value);
});

nobelChatSuggestions.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
        sendNobelBuddyQuestion(button.dataset.question);
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nobelChatWidget.classList.contains("open")) {
        setNobelChatOpen(false);
        nobelChatToggle.focus();
    }
});
