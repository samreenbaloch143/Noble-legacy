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

if (navToggle) {

    navToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

    $$(".nav-menu a").forEach((link) => {

        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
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
        category: "Medicine",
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

/* =========================
   WINNER CARD TEMPLATE
========================= */

function createWinnerCard(winner, index) {
    return `
        <article class="card reveal show">
            <img src="${winner.image}" alt="${winner.name}">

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

    const filteredWinners = winners.filter((winner) => {
        const matchesSearch =
            winner.name.toLowerCase().includes(searchValue) ||
            winner.country.toLowerCase().includes(searchValue) ||
            winner.category.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" || 
            winner.category === selectedCategory;

        return matchesSearch && matchesCategory;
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
    const target = Number(counter.dataset.target);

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

if ($("#newsletterForm")) {

    $("#newsletterForm").addEventListener("submit", (event) => {

        event.preventDefault();

        $("#formMessage").textContent =
            "Thank you! Your message has been submitted successfully.";

        $("#newsletterForm").reset();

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
