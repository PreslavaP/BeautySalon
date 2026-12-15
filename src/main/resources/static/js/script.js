/* ИНТРО */
document.addEventListener("DOMContentLoaded", function() {
    document.body.classList.add("loading");

    setTimeout(function() {
        const introScreen = document.getElementById("intro-screen");

        if (introScreen) {
            introScreen.style.opacity = '0';

            setTimeout(function() {
                introScreen.style.display = 'none';
                document.body.classList.remove("loading");
            }, 600);
        } else {
            document.body.classList.remove("loading");
        }

    }, 4000);
});

/* --- Функция за показване/скриване на падащото меню в навигационната лента --- */
function toggleDropdown(event) {
    event.stopPropagation();
    const dropdown = document.getElementById("dropdownContent");
    if (dropdown) {
        dropdown.classList.toggle("show");
    }
}

window.addEventListener("click", function() {
    const dropdown = document.getElementById("dropdownContent");
    if (dropdown && dropdown.classList.contains("show")) {
        dropdown.classList.remove("show");
    }
});

/* --- Затваряне на мобилното меню при избор на връзка --- */
document.addEventListener("DOMContentLoaded", function () {
    const navMenu = document.getElementById("nav-menu");
    const hamburger = document.querySelector(".hamburger");

    if (!navMenu) return;

    navMenu.addEventListener("click", function (event) {
        const link = event.target.closest("a");
        if (!link) return;

        const href = link.getAttribute("href");
        if (!href || href === "#") return;

        const hashIndex = href.indexOf("#");
        if (hashIndex !== -1) {
            const targetId = href.slice(hashIndex + 1);
            const targetEl = document.getElementById(targetId);

            navMenu.classList.remove("active");
            if (hamburger) {
                hamburger.classList.remove("active");
            }

            if (targetEl) {
                event.preventDefault();
                setTimeout(() => {
                    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 120);
            }
            return;
        }

        navMenu.classList.remove("active");
        if (hamburger) {
            hamburger.classList.remove("active");
        }
    });
});

/* --- Функционалност за Search бутона --- */
/* --- Конфигурация на страниците (лесно се допълва с нови) --- */
const sitePages = [
    {
        title: "Начало",
        url: "/",
        keywords: ["начало", "начлна страница", "запази час", "салон", "красота"]
    },
    {
        title: "Услуги и ценоразпис",
        url: "/general-services",
        keywords: ["услуги", "ценоразпис", "цени", "прайслист", "процедури"]
    },
    {
        title: "Екип / За нас",
        url: "/team",
        keywords: ["за нас", "екип", "специалисти", "история"]
    },
    {
        title: "Продукти",
        url: "/products",
        keywords: ["продукти", "козметика", "грижа", "магазин"]
    },
    {
        title: "Запазване на час",
        url: "/booking",
        keywords: ["запази час", "резервация", "час", "букинг"]
    },
    {
        title: "Обучения",
        url: "/trainings",
        keywords: ["обучения", "курсове", "академия", "сертификат"]
    },
    {
        title: "Често задавани въпроси (FAQs)",
        url: "/faqs",
        keywords: ["въпроси", "faq", "често задавани", "информация"]
    },
    {
        title: "Помощ",
        url: "/help",
        keywords: ["помощ", "контакти", "съдействие", "поддръжка"]
    },
    {
        title: "Поверителност",
        url: "/privacy-policy",
        keywords: ["поверителност", "лични данни", "политика", "gdpr"]
    },
    {
        title: "Вход",
        url: "/login",
        keywords: ["вход", "влез", "профил", "акаунт"]
    },
    {
        title: "Регистрация",
        url: "/register",
        keywords: ["регистрация", "нов профил", "създай акаунт"]
    }
];

const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector(".search-input");
const searchResults = document.querySelector(".search-results");

const searchableElements = document.querySelectorAll(
    "h1, h2, h3, h4, h5, h6, p, li"
);

function isHomePage() {
    const path = window.location.pathname;
    return path === "/" || path === "/index" || path.endsWith("/index.html");
}

function normalizePath(path) {
    if (!path || path === "/") return "/";
    return path.replace(/\.html$/, "").replace(/\/+$/, "") || "/";
}

if (searchInput && searchResults) {
    searchInput.addEventListener("input", function () {
        const query = searchInput.value.toLowerCase().trim();

        if (!query) {
            searchResults.innerHTML = "";
            searchResults.classList.remove("active");
            return;
        }

        const combinedResults = [];

        searchableElements.forEach((element) => {
            if (
                element.closest(".search-box-container") ||
                element.closest("header") ||
                element.closest("nav")
            ) {
                return;
            }

            const text = element.textContent.trim().replace(/\s+/g, " ");
            if (!text) return;

            if (text.toLowerCase().includes(query)) {
                if (!combinedResults.some((item) => item.element === element)) {
                    combinedResults.push({
                        type: "local",
                        element: element,
                        title: text,
                        badge: isHomePage() ? "Началната страница" : "Текущата страница"
                    });
                }
            }
        });

        combinedResults.sort((a, b) => {
            const aIsHeading = /^H[1-6]$/.test(a.element.tagName) ? 0 : 1;
            const bIsHeading = /^H[1-6]$/.test(b.element.tagName) ? 0 : 1;
            return aIsHeading - bIsHeading;
        });

        const currentNormalizedPath = normalizePath(window.location.pathname);

        sitePages.forEach((page) => {
            const pageCleanPath = normalizePath(page.url.split("#")[0]);
            const isSamePage = pageCleanPath === currentNormalizedPath;

            const matchesTitle = page.title.toLowerCase().includes(query);
            const matchesKeywords = page.keywords.some((kw) =>
                kw.toLowerCase().includes(query)
            );

            if (matchesTitle || matchesKeywords) {
                if (isSamePage && !page.url.includes("#") && combinedResults.length > 0) {
                    return;
                }

                combinedResults.push({
                    type: "page",
                    url: page.url,
                    title: page.title,
                    badge: isSamePage ? "Началната страница" : "Страница"
                });
            }
        });

        const limitedResults = combinedResults.slice(0, 6);

        if (limitedResults.length === 0) {
            searchResults.innerHTML = `
                <div class="search-no-results">
                    Няма намерени резултати
                </div>
            `;
            searchResults.classList.add("active");
            return;
        }

        searchResults.innerHTML = "";

        limitedResults.forEach((item) => {
            const resultElement = document.createElement("div");
            resultElement.classList.add("search-result");

            const shortTitle =
                item.title.length > 75 ? item.title.slice(0, 75) + "…" : item.title;

            resultElement.innerHTML = `
                <div class="search-result-title">
                    ${highlightText(shortTitle, query)}
                </div>
                <small class="search-result-badge">${item.badge}</small>
            `;

            resultElement.addEventListener("click", function () {
                searchResults.classList.remove("active");
                searchInput.value = "";

                if (item.type === "page") {
                    window.location.href = item.url;
                    return;
                }

                item.element.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                item.element.classList.add("search-highlight");
                setTimeout(() => {
                    item.element.classList.remove("search-highlight");
                }, 2000);
            });

            searchResults.appendChild(resultElement);
        });

        searchResults.classList.add("active");
    });
}

function highlightText(text, query) {
    const regex = new RegExp("(" + escapeRegExp(query) + ")", "gi");
    return text.replace(regex, "<strong>$1</strong>");
}

function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

if (searchForm && searchResults) {
    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const firstResult = searchResults.querySelector(".search-result");
        if (firstResult) {
            firstResult.click();
        }
    });
}

document.addEventListener("click", function (event) {
    if (
        searchResults &&
        searchForm &&
        !searchResults.contains(event.target) &&
        !searchForm.contains(event.target)
    ) {
        searchResults.classList.remove("active");
    }
});

/* --- Функционалност телефон ---*/
const phoneLinks = document.querySelectorAll(".phone-link");

function isMobileDevice() {
    return (
        /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent
        ) || window.matchMedia("(max-width: 768px)").matches
    );
}

phoneLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
        if (isMobileDevice()) {
            return;
        }

        event.preventDefault();

        const phoneNumber =
            link.getAttribute("data-phone") || link.textContent.trim();

        const toast = link.parentElement.querySelector(".copy-toast");

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard
                .writeText(phoneNumber)
                .then(() => showCopyMessage(toast, "Копирано!"))
                .catch(() => fallbackCopy(phoneNumber, toast));
        } else {
            fallbackCopy(phoneNumber, toast);
        }
    });
});

function fallbackCopy(text, toast) {
    const tempInput = document.createElement("input");
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
    showCopyMessage(toast, "Копирано!");
}

function showCopyMessage(toast, message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");

    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.textContent = "";
        toast.classList.remove("visible");
    }, 2000);
}

/* --- Функционалност форма за въпроси --- */
document.addEventListener("DOMContentLoaded", function () {
    const qaForm = document.querySelector(".qa-form");
    const toastNotification = document.getElementById("toast-notification");
    const fileInput = document.getElementById("image-upload");
    const fileSuccessMessage = document.getElementById("file-success-message");

    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
    const ALLOWED_MIME_TYPES = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/gif"
    ];
    const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

    let isSubmitting = false;

    function validateImageFile(file) {
        if (!file) {
            return { valid: true };
        }

        const fileName = file.name.toLowerCase();
        const hasValidExtension = ALLOWED_EXTENSIONS.some(ext => fileName.endsWith(ext));
        const hasValidMime = ALLOWED_MIME_TYPES.includes(file.type.toLowerCase());

        if (!hasValidExtension || !hasValidMime) {
            return {
                valid: false,
                error: "Позволени са само снимки (JPG, JPEG, PNG, WEBP, GIF)."
            };
        }

        if (file.size > MAX_FILE_SIZE) {
            return {
                valid: false,
                error: "Снимката не трябва да надвишава 5 MB."
            };
        }

        return { valid: true };
    }

    function resetFileStatus() {
        if (fileInput) {
            fileInput.value = "";
        }
        if (fileSuccessMessage) {
            fileSuccessMessage.textContent = "";
            fileSuccessMessage.style.color = "#4CAF50";
        }
    }

    if (fileInput && fileSuccessMessage) {
        fileInput.addEventListener("change", function () {
            const file = fileInput.files && fileInput.files[0];
            if (!file) {
                resetFileStatus();
                return;
            }

            const check = validateImageFile(file);
            if (!check.valid) {
                alert(check.error);
                resetFileStatus();
                return;
            }

            fileSuccessMessage.style.color = "#4CAF50";
            fileSuccessMessage.textContent = "Избран файл: " + file.name;
        });
    }

    if (qaForm) {
        qaForm.addEventListener("submit", function (e) {
            e.preventDefault();
            if (isSubmitting) return;

            const selectedFile = fileInput && fileInput.files ? fileInput.files[0] : null;
            const check = validateImageFile(selectedFile);

            if (!check.valid) {
                alert(check.error);
                resetFileStatus();
                return;
            }

            const submitBtn = qaForm.querySelector(".btn-submit-qa");
            const originalBtnText = submitBtn ? submitBtn.textContent : "";

            isSubmitting = true;
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "ИЗПРАЩАНЕ...";
            }

            const formData = new FormData(qaForm);

            fetch(qaForm.action, {
                method: "POST",
                body: formData
            })
            .then(async response => {
                if (response.ok) {
                    if (toastNotification) {
                        toastNotification.classList.add("show");
                        setTimeout(() => {
                            toastNotification.classList.remove("show");
                        }, 4000);
                    }

                    qaForm.reset();
                    resetFileStatus();
                } else {
                    const errorMessage = await response.text();
                    alert(errorMessage || "Възникна грешка при изпращането на съобщението.");
                }
            })
            .catch(error => {
                console.error("Error:", error);
                alert("Грешка при връзката със сървъра.");
            })
            .finally(() => {
                isSubmitting = false;
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText || "ИЗПРАТИ";
                }
            });
        });
    }
});

/* --- Разделно появяване при скрол на „За нас“ --- */
document.addEventListener("DOMContentLoaded", () => {
    const aboutHead = document.querySelector(".js-about-head");
    const aboutItems = document.querySelectorAll(".about-section .about-image, .about-section .about-text");

    if (aboutHead) {
        const headObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                    } else {
                        entry.target.classList.remove("is-visible");
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -10px 0px"
            }
        );

        headObserver.observe(aboutHead);
    }

    if (aboutItems.length) {
        const contentObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                    } else {
                        entry.target.classList.remove("is-visible");
                    }
                });
            },
            {
                threshold: 0.45,
                rootMargin: "0px 0px -90px 0px"
            }
        );

        aboutItems.forEach((item) => contentObserver.observe(item));
    }
});

/* --- Функционалност за Ценоразпис + Описание на услугите --- */
document.addEventListener('DOMContentLoaded', () => {
    const servicesData = {
        manicure: {
            title: "МАНИКЮР И ПЕДИКЮР",
            items: [
                {
                    name: "Класически маникюр",
                    details: '<i class="fa-regular fa-clock"></i> 30 мин.',
                    price: "20 €",
                    description: "Нежна и прецизна грижа за естествените нокти – оформяне на нокътната плочка, обработка на кутикулите, подхранващо масло и хидратиращ крем за копринено меки ръце.",
                    image: "/images/classic-manicure.jpg"
                },
                {
                    name: "Маникюр с обикновен лак",
                    details: '<i class="fa-regular fa-clock"></i> 30 мин.',
                    price: "20 €",
                    description: "Класически маникюр, завършен с нанасяне на висококачествен обикновен лак в цвят по Ваш избор и топ покритие за блясък.",
                    image: "/images/regular-polish.jpg"
                },
                {
                    name: "Маникюр с гел лак",
                    details: '<i class="fa-regular fa-clock"></i> 1 час',
                    price: "25 €",
                    description: "Дълготраен блясък и безупречен цвят до 4 седмици без обелване. Включва прецизно почистване на кутикулите и изравняване.",
                    image: "/images/gel-polish.jpg"
                },
                {
                    name: "Маникюр с укрепване с каучукова база и гел лак",
                    details: '<i class="fa-regular fa-clock"></i> 1 час',
                    price: "30 €",
                    description: "Идеален избор за тънки и чупливи нокти. Каучуковата база създава перфектна архитектура и здравина на естествения нокът.",
                    image: "/images/rubber-base.jpg"
                },
                {
                    name: "Ноктопластика/Поддръжка с гел/акригел/акрил и гел лак върху естествен нокът",
                    details: '<i class="fa-regular fa-clock"></i> 1:30 час',
                    price: "40 €",
                    description: "Укрепване или поддръжка с твърд материал (гел, акригел или акрил) за максимална издръжливост и елегантна форма.",
                    image: "/images/gel-overlay.jpg"
                },
                {
                    name: "Изграждане гел/акригел/акрил и гел лак",
                    details: 'Размер S <i class="fa-regular fa-clock"></i> 2 часа',
                    price: "45 €",
                    noBorder: true,
                    description: "Удължаване на ноктите с шаблони в къс, практичен размер S с избрана от Вас форма и цвят гел лак.",
                    image: "/images/extensions-s.jpg"
                },
                {
                    name: "Изграждане гел/акригел/акрил и гел лак",
                    displayName: "Изграждане (Размер M)",
                    repeatLabel: true,
                    details: 'Размер M <i class="fa-regular fa-clock"></i> 2 часа',
                    price: "50 €",
                    noBorder: true,
                    description: "Изграждане на нокти в средна дължина (Размер M) с прецизна архитектура и покритие с гел лак.",
                    image: "/images/extensions-m.jpg"
                },
                {
                    name: "Изграждане гел/акригел/акрил и гел лак",
                    displayName: "Изграждане (Размер L)",
                    repeatLabel: true,
                    details: 'Размер L <i class="fa-regular fa-clock"></i> 2 часа',
                    price: "55 €",
                    noBorder: true,
                    description: "Ефектна дължина (Размер L), изградена с висок клас материали за здравина и грациозна визия.",
                    image: "/images/extensions-l.jpg"
                },
                {
                    name: "Изграждане гел/акригел/акрил и гел лак",
                    displayName: "Изграждане (Размер XL)",
                    repeatLabel: true,
                    details: 'Размер XL <i class="fa-regular fa-clock"></i> 2 часа',
                    price: "60 €",
                    description: "Екстра дълги нокти (Размер XL) с индивидуално оформяне и покритие с гел лак.",
                    image: "/images/extensions-xl.jpg"
                },
                {
                    name: "Ноктопластика/Изграждане с вграден дизайн",
                    details: "Времетраенето варира",
                    price: "Цената варира",
                    description: "Уникален арт дизайн, вграден директно в архитектурата на нокътя – брокати, сухи цветя, фолио или аквариум ефект.",
                    image: "/images/inlaid-design.jpg"
                },
                {
                    name: "Поправка на нокът",
                    details: '<i class="fa-regular fa-clock"></i> 15 мин.',
                    price: "5 €",
                    description: "Бързо възстановяване и изграждане на счупен или наранен нокът.",
                    image: "/images/nail-repair.jpg"
                },
                {
                    name: 'Декорация на нокът <br><small>(френски, омбре, детайлна рисунка, бърз салонен дизайн, камъни, релефна декорация, вградена декорация)</small>',
                    displayName: "Декорация на нокът",
                    details: "Калкулира се отделно!",
                    price: "0.50 € - 5 €",
                    description: "Ръчно рисувани декорации, класически или цветен френски, омбре преливки, инкрустация с кристали и релефни елементи.",
                    image: "/images/nail-art.jpg"
                },
                {
                    name: "Сваляне на материал, оформяне и комбиниран/апаратен маникюр",
                    details: '<i class="fa-regular fa-clock"></i> 30 мин.',
                    price: "20 €",
                    description: "Щадящо сваляне на старото покритие, оформяне на свободния край и цялостна обработка на кутикулите.",
                    image: "/images/removal.jpg"
                },
                {
                    name: "Класически педикюр",
                    details: '<i class="fa-regular fa-clock"></i> 1 час',
                    price: "30 €",
                    description: "Пълна грижа за ходилата и ноктите – обработка на пети и загрубяла кожа, оформяне на ноктите и релаксиращ масаж с подхранващ крем.",
                    image: "/images/classic-pedicure.jpg"
                },
                {
                    name: "Лакиране с гел лак (педикюр)",
                    details: '<i class="fa-regular fa-clock"></i> 1 час',
                    price: "30 €",
                    description: "Оформяне на ноктите на краката, обработка на кутикулите и нанасяне на дълготраен гел лак.",
                    image: "/images/gel-pedicure.jpg"
                },
                {
                    name: "Лакиране с обикновен лак (педикюр)",
                    details: '<i class="fa-regular fa-clock"></i> 1 час',
                    price: "20 €",
                    description: "Естетично оформяне на ноктите на краката и лакиране с класически лак.",
                    image: "/images/regular-pedicure.jpg"
                },
                {
                    name: "Педикюр",
                    details: '<i class="fa-regular fa-clock"></i> 1 час',
                    price: "45 €",
                    description: "Цялостен естетически педикюр с обработка на ходилата и покритие с гел лак за перфектен завършек.",
                    image: "/images/full-pedicure.jpg"
                }
            ]
        },
        cosmetics: {
            title: "КОЗМЕТИЧНИ ПРОЦЕДУРИ",
            items: [
                {
                    name: "Почистване на лице",
                    details: '<i class="fa-regular fa-clock"></i> 1 час',
                    price: "35 €",
                    description: "Дълбоко почистване и освежаване на кожата на лицето, съобразено с Вашия тип кожа.",
                    image: "/images/facial.jpg"
                }
            ]
        },
        other1: {
            title: "ДРУГИ УСЛУГИ 1",
            items: [
                {
                    name: "Примерна процедура 1",
                    details: '<i class="fa-regular fa-clock"></i> 45 мин.',
                    price: "25 €",
                    description: "Описание на процедурата.",
                    image: "/images/placeholder.png"
                }
            ]
        },
        other2: {
            title: "ДРУГИ УСЛУГИ 2",
            items: [
                {
                    name: "Примерна процедура 2",
                    details: '<i class="fa-regular fa-clock"></i> 45 мин.',
                    price: "30 €",
                    description: "Описание на процедурата.",
                    image: "/images/placeholder.png"
                }
            ]
        }
    };

    const pricesSection = document.getElementById('prices');
    const flipCard = document.getElementById('price-flip-card');
    const sectionTitle = document.getElementById('dynamic-section-title');
    const categoryBannerTitle = document.getElementById('selected-category-title');
    const priceTableBody = document.getElementById('price-table-body');

    const descTitle = document.getElementById('desc-procedure-title');
    const descText = document.getElementById('desc-procedure-text');
    const descImg = document.getElementById('desc-procedure-img');
    const btnBack = document.getElementById('btn-back-to-prices');

    // Мести текста на натиснатата категория към банера в ЦЕНОРАЗПИС.
    // Страницата се скролира с ръчна анимация, синхронизирана с думата.
    // Секция ЦЕНОРАЗПИС остава тъмна и празна, докато думата не кацне,
    // и чак тогава се появява плавно.
    let flightId = 0;

    function animateClickedCategoryToPrices(clickedCell, categoryLabel) {
        if (!clickedCell || !categoryBannerTitle) {
            pricesSection.classList.remove('is-preparing');
            pricesSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        const myFlight = ++flightId;  // ако се натисне друга категория, старата анимация спира

        // Ако има предишна анимация, я махаме
        document.querySelectorAll('.flying-category-title').forEach(el => el.remove());

        const startRect = clickedCell.getBoundingClientRect();
        const startScrollY = window.scrollY;

        const flyer = document.createElement('div');
        flyer.className = 'flying-category-title';
        flyer.textContent = categoryLabel;
        document.body.appendChild(flyer);

        const flyerW = flyer.offsetWidth;
        const flyerH = flyer.offsetHeight;

        // Къде ще е скролът накрая (секцията ценоразпис в средата на екрана)
        const sectionTopDoc = pricesSection.getBoundingClientRect().top + startScrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const endScrollY = Math.min(
            maxScroll,
            Math.max(0, sectionTopDoc - (window.innerHeight - pricesSection.offsetHeight) / 2)
        );

        // Къде е банерът на екрана, когато скролът стигне края
        const bannerRect = categoryBannerTitle.getBoundingClientRect();
        const bannerCenterXView = bannerRect.left + bannerRect.width / 2;
        const bannerCenterYDoc = bannerRect.top + startScrollY + bannerRect.height / 2;
        const endX = bannerCenterXView - flyerW / 2;
        const endY = bannerCenterYDoc - endScrollY - flyerH / 2;

        const startX = startRect.left;
        const startY = startRect.top + startRect.height / 2 - flyerH / 2;

        // Истинският банер е скрит, докато летящият текст го замества
        categoryBannerTitle.style.transition = 'none';
        categoryBannerTitle.style.opacity = '0';

        const DURATION = 1200;
        const FADE_IN = 900;  // колко се появява секцията след кацането (трябва да е като в prices.css)
        const startTime = performance.now();
        const easeInOut = t => (t < 0.5)
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;

        function frame(now) {
            if (myFlight !== flightId) return;

            const progress = Math.min(1, (now - startTime) / DURATION);
            const eased = easeInOut(progress);

            // Страницата и думата използват ЕДНО И СЪЩО движение
            window.scrollTo({
                top: startScrollY + (endScrollY - startScrollY) * eased,
                behavior: 'instant'
            });
            const x = startX + (endX - startX) * eased;
            const y = startY + (endY - startY) * eased;
            flyer.style.transform = `translate(${x}px, ${y}px)`;

            if (progress < 1) {
                requestAnimationFrame(frame);
                return;
            }

            // Думата е кацнала: секцията плавно се появява около нея
            pricesSection.classList.remove('is-preparing');
            flyer.classList.add('is-landed');  // кутийката на думата се стопява, остава само текстът

            // Когато секцията се е появила напълно, истинският банер заема мястото на летящия текст
            setTimeout(() => {
                if (myFlight !== flightId) return;
                categoryBannerTitle.style.opacity = '1';
                flyer.remove();
            }, FADE_IN + 50);
        }

        requestAnimationFrame(frame);
    }

    document.querySelectorAll('.category-row').forEach(row => {
        row.addEventListener('click', () => {
            const categoryKey = row.getAttribute('data-category');
            const categoryData = servicesData[categoryKey];
            if (!categoryData) return;

            const clickedCell = row.querySelector('td');

            flipCard.classList.remove('is-flipped');
            sectionTitle.textContent = "ЦЕНОРАЗПИС";
            categoryBannerTitle.textContent = categoryData.title;

            priceTableBody.innerHTML = '';
            categoryData.items.forEach(item => {
                const tr = document.createElement('tr');
                if (item.noBorder) {
                    tr.style.borderBottom = 'none';
                }

                const firstColClass = item.repeatLabel ? 'class="repeat-label"' : '';
                tr.innerHTML = `
                    <td ${firstColClass}>${item.name}</td>
                    <td>${item.details}</td>
                    <td class="price-val">${item.price}</td>
                `;

                tr.addEventListener('click', () => {
                    descTitle.textContent = item.displayName || item.name;
                    descText.textContent = item.description;
                    descImg.src = item.image;
                    descImg.alt = item.displayName || item.name;

                    sectionTitle.textContent = "ОПИСАНИЕ НА УСЛУГА";
                    flipCard.classList.add('is-flipped');
                });

                priceTableBody.appendChild(tr);
            });

            pricesSection.classList.add('is-preparing');   // секцията е тъмна и празна, докато думата лети
            pricesSection.classList.remove('hidden-section');
            animateClickedCategoryToPrices(clickedCell, categoryData.title);
        });
    });

    btnBack.addEventListener('click', () => {
        flipCard.classList.remove('is-flipped');
        sectionTitle.textContent = "ЦЕНОРАЗПИС";
    });
});

/* --- Ефект при скрол: ЗА НАС → УСЛУГИ (приближаване, завъртане, преливане; компютър и телефон) --- */
document.addEventListener('DOMContentLoaded', () => {
    const story = document.getElementById('story');
    if (!story) return;

    const stage = story.querySelector('.story-stage');
    const aboutLayer = story.querySelector('.story-about');
    const aboutImg = story.querySelector('.about-image img');
    const aboutHead = story.querySelector('.about-head');
    const aboutText = story.querySelector('.about-text');
    if (!stage || !aboutLayer || !aboutImg) return;

    // ---- Настройки (може да се променят) ----
    const BG_FROM = [255, 255, 255];  // цвят на фона "За нас" (бяло)
    const BG_TO = [13, 6, 4];         // цвят, към който се затъмнява (#0d0604, като Услуги)
    const ZOOM_DESKTOP = 2.4;         // колко пъти се увеличава снимката на компютър
    const ZOOM_MOBILE = 2.0;          // ... и на телефон
    const FACE_X = 0.37;              // къде е лицето в снимката (37% отляво)
    const FACE_Y = 0.31;              // ... и (31% отгоре)
    const ABOUT_TURN = 55;            // на колко градуса се завърта снимката на жената
    const SERVICES_ROT = -50;         // от колко градуса се завърта снимката на Услуги

    // ---- Помощни функции ----
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const seg = (p, a, b) => clamp((p - a) / (b - a));  // част от 0 до 1 между a и b
    const ease = t => (t < 0.5) ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    let dx = 0;
    let dy = 0;
    let needsMeasure = true;
    let ticking = false;

    // Колко трябва да се премести лицето, за да е в центъра на екрана
    function measure() {
        aboutImg.style.transform = 'none';
        const s = stage.getBoundingClientRect();
        const r = aboutImg.getBoundingClientRect();
        const faceX = r.left - s.left + r.width * FACE_X;
        const faceY = r.top - s.top + r.height * FACE_Y;
        dx = s.width / 2 - faceX;
        dy = s.height * 0.42 - faceY;
    }

    function update() {
        ticking = false;

        if (needsMeasure) {
            measure();
            needsMeasure = false;
        }

        const total = story.offsetHeight - window.innerHeight;
        const p = clamp(-story.getBoundingClientRect().top / total);  // 0 → 1 по целия ефект
        const zoomMax = window.innerWidth <= 768 ? ZOOM_MOBILE : ZOOM_DESKTOP;

        // Фази
        const zoom = ease(seg(p, 0.08, 0.50));    // приближаване + затъмняване на фона
        const turn = seg(p, 0.36, 0.80);          // завъртане + преливане
        const ui = ease(seg(p, 0.76, 0.95));      // появяване на таблицата
        const textFade = 1 - seg(p, 0.08, 0.22);  // текстът избледнява в началото

        // 1) Фонът на "За нас" се затъмнява към тъмното на "Услуги"
        const bg = BG_FROM.map((c, i) => Math.round(c + (BG_TO[i] - c) * zoom));
        aboutLayer.style.setProperty('--about-bg', `rgb(${bg[0]}, ${bg[1]}, ${bg[2]})`);

        // 2) Текст и заглавие избледняват
        const fade = textFade >= 1 ? '' : `opacity(${textFade})`;
        if (aboutHead) aboutHead.style.filter = fade;
        if (aboutText) aboutText.style.filter = fade;

        // 3) Снимката на жената: приближава се към центъра, после леко се завърта и избледнява
        const scale = 1 + (zoomMax - 1) * zoom;
        const angle = ease(seg(turn, 0, 0.7)) * ABOUT_TURN;
        const imgOpacity = 1 - ease(seg(turn, 0.2, 0.75));
        aboutImg.style.transform =
            `perspective(1400px) translate(${dx * zoom}px, ${dy * zoom}px) scale(${scale}) rotateY(${angle}deg)`;
        aboutImg.style.opacity = imgOpacity;

        // 4) Снимката на Услуги идва от другата страна и се прелива (двете се застъпват, без тъмна "дупка")
        const svcOpacity = ease(seg(turn, 0.1, 0.65));
        const svcRot = SERVICES_ROT * (1 - ease(seg(turn, 0.1, 1)));
        const svcScale = 1.1 - 0.1 * ease(seg(turn, 0.1, 1));
        story.style.setProperty('--svc-bg-o', svcOpacity.toFixed(3));
        story.style.setProperty('--svc-rot', `${svcRot.toFixed(2)}deg`);
        story.style.setProperty('--svc-scale', svcScale.toFixed(4));

        // 5) Заглавие и таблица на Услуги
        story.style.setProperty('--svc-ui', ui.toFixed(3));
        story.classList.toggle('is-ui-on', ui > 0.6);
    }

    function requestUpdate() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', () => { needsMeasure = true; requestUpdate(); });
    window.addEventListener('orientationchange', () => { needsMeasure = true; requestUpdate(); });
    window.addEventListener('load', () => { needsMeasure = true; requestUpdate(); });
    aboutImg.addEventListener('load', () => { needsMeasure = true; requestUpdate(); });

    requestUpdate();
});

/* --- Плавни преходи между секциите --- */
document.addEventListener('DOMContentLoaded', () => {

    // 1) Видеото в началото се стопява в бяло и бутонът избледнява, докато скролираш надолу
    const hero = document.querySelector('.hero-section');
    const heroWrapper = document.querySelector('.hero-wrapper');

    if (hero) {
        let heroTicking = false;
        const clamp = (v) => Math.min(1, Math.max(0, v));

        function updateHero() {
            heroTicking = false;
            const vh = window.innerHeight;
            const y = window.scrollY;

            // Стопяване на долния край (до 30% от височината на екрана)
            const fade = clamp(y / (vh * 0.7)) * vh * 0.3;
            hero.style.setProperty('--hero-fade', `${fade.toFixed(1)}px`);

            // Бутонът "ЗАПАЗИ ЧАС" избледнява в началото на скрола
            if (heroWrapper) {
                heroWrapper.style.opacity = (1 - clamp(y / (vh * 0.35))).toFixed(3);
            }
        }

        window.addEventListener('scroll', () => {
            if (!heroTicking) {
                heroTicking = true;
                requestAnimationFrame(updateHero);
            }
        }, { passive: true });

        updateHero();
    }

    // 2) Заглавия, отзиви, брандове и футър се появяват плавно (едно след друго)
    const revealList = [
        ['.reviews-section .title', 0],
        ['.reviews-section .section-subtitle', 0.12],
        ['.reviews-grid', 0.24],
        ['.partners-section .title', 0],
        ['.partners-slider', 0.15],
        ['.contacts-container', 0],
        ['.footer-bottom', 0.1]
    ];

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target); // появява се веднъж
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealList.forEach(([selector, delay]) => {
        document.querySelectorAll(selector).forEach((el) => {
            el.classList.add('reveal');
            el.style.setProperty('--reveal-delay', `${delay}s`);
            revealObserver.observe(el);
        });
    });
});