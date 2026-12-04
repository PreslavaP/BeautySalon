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
    const aboutItems = document.querySelectorAll("#about .about-image, #about .about-text");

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

    function animateClickedCategoryToPrices(clickedCell, categoryLabel) {
        if (!clickedCell || !categoryBannerTitle) {
            pricesSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        document.querySelectorAll('.flying-category-title').forEach(el => el.remove());

        const startRect = clickedCell.getBoundingClientRect();
        const startScrollY = window.scrollY;

        const flyer = document.createElement('div');
        flyer.className = 'flying-category-title';
        flyer.textContent = categoryLabel;
        document.body.appendChild(flyer);

        const flyerW = flyer.offsetWidth;
        const flyerH = flyer.offsetHeight;

        const sectionTopDoc = pricesSection.getBoundingClientRect().top + startScrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const endScrollY = Math.min(
            maxScroll,
            Math.max(0, sectionTopDoc - (window.innerHeight - pricesSection.offsetHeight) / 2)
        );

        const bannerRect = categoryBannerTitle.getBoundingClientRect();
        const bannerCenterXView = bannerRect.left + bannerRect.width / 2;
        const bannerCenterYDoc = bannerRect.top + startScrollY + bannerRect.height / 2;
        const endX = bannerCenterXView - flyerW / 2;
        const endY = bannerCenterYDoc - endScrollY - flyerH / 2;

        const startX = startRect.left;
        const startY = startRect.top + startRect.height / 2 - flyerH / 2;

        categoryBannerTitle.style.transition = 'opacity 0.3s ease';
        categoryBannerTitle.style.opacity = '0';

        const DURATION = 1200;
        const startTime = performance.now();
        const easeInOut = t => (t < 0.5)
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;

        function frame(now) {
            const progress = Math.min(1, (now - startTime) / DURATION);
            const eased = easeInOut(progress);

            window.scrollTo({
                top: startScrollY + (endScrollY - startScrollY) * eased,
                behavior: 'instant'
            });
            const x = startX + (endX - startX) * eased;
            const y = startY + (endY - startY) * eased;
            flyer.style.transform = `translate(${x}px, ${y}px)`;

            if (progress < 1) {
                requestAnimationFrame(frame);
            } else {
                categoryBannerTitle.style.opacity = '1';
                flyer.style.opacity = '0';
                setTimeout(() => flyer.remove(), 350);
            }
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

            pricesSection.classList.remove('hidden-section');
            animateClickedCategoryToPrices(clickedCell, categoryData.title);
        });
    });

    btnBack.addEventListener('click', () => {
        flipCard.classList.remove('is-flipped');
        sectionTitle.textContent = "ЦЕНОРАЗПИС";
    });
});