const products = [
    {
        id: 1,
        name: "Трактор ДМТЗ 3254",
        image: "ДМТЗ3254.png",
        description: "Колісний міні-трактор 4х4, потужність 24 к.с., 3-циліндровий дизельний двигун. 8 передач вперед, 2 назад.",
        price: null,
        category: "tractor",
        iconCategory: "tractor",
        specs: {
            "Марка / Модель": "ДМТЗ 3254",
            "Тип двигуна": "3-циліндровий, 4-тактний",
            "Потужність двигуна": "17,60 кВт (24,0 к.с.) при 2200 об/хв",
            "Колісна формула": "4х4",
            "Привод": "Пряма передача",
            "Тип палива": "Дизельне",
            "Система запуску": "Електричний стартер",
            "Блокування диф.": "+",
            "Шини передні": "7.50-16.0 (ялинка)",
            "Шини задні": "11.2-24.0 (ялинка)",
            "Об'єм двигуна, см³": "1532",
            "Охолодження": "Водяне радіаторне",
            "Трансмісія": "Шестерний редуктор",
            "КПП": "8 вперед / 2 назад (4+1)х2"
        }
    },
    {
        id: 2,
        name: "Трактор ДМТЗ 3254Р",
        image: "ДМТЗ3254Р.png",
        description: "Колісний міні-трактор 4х4, 24 к.с., збільшений задній кліренс — задні шини 11.20-28.0. 16 передач.",
        price: null,
        category: "tractor",
        iconCategory: "tractor",
        specs: {
            "Марка / Модель": "ДМТЗ 3254Р",
            "Тип двигуна": "3-циліндровий, 4-тактний",
            "Потужність двигуна": "17,60 кВт (24,0 к.с.) при 2200 об/хв",
            "Колісна формула": "4х4",
            "Привод": "Пряма передача",
            "Тип палива": "Дизельне",
            "Система запуску": "Електричний стартер",
            "Блокування диф.": "+",
            "Шини передні": "7.50-16.0 (ялинка)",
            "Шини задні": "11.20-28.0 (ялинка)",
            "Об'єм двигуна, см³": "1532",
            "Охолодження": "Водяне радіаторне",
            "Трансмісія": "Шестерний редуктор",
            "КПП": "8 вперед / 8 назад (4+4)х2"
        }
    },
    {
        id: 3,
        name: "Трактор ДМТЗ 3254РХ",
        image: "ДМТЗ3254РХ.png",
        description: "Колісний міні-трактор 4х4, 24 к.с., задні шини 11.20-24.0. Повний реверс: 8 передач вперед і назад.",
        price: null,
        category: "tractor",
        iconCategory: "tractor",
        specs: {
            "Марка / Модель": "ДМТЗ 3254РХ",
            "Тип двигуна": "3-циліндровий, 4-тактний",
            "Потужність двигуна": "17,60 кВт (24,0 к.с.) при 2200 об/хв",
            "Колісна формула": "4х4",
            "Привод": "Пряма передача",
            "Тип палива": "Дизельне",
            "Система запуску": "Електричний стартер",
            "Блокування диф.": "+",
            "Шини передні": "7.50-16.0 (ялинка)",
            "Шини задні": "11.20-24.0 (ялинка)",
            "Об'єм двигуна, см³": "1532",
            "Охолодження": "Водяне радіаторне",
            "Трансмісія": "Шестерний редуктор",
            "КПП": "8 вперед / 8 назад (4+4)х2"
        }
    },
    {
        id: 4,
        name: "Трактор ДМТЗ T-252",
        image: "ДМТЗT-252.png",
        description: "Міні-трактор 4х2, 24 к.с., одноциліндровий двигун. Кліноременева передача, ручний та електростартер.",
        price: null,
        category: "tractor",
        iconCategory: "tractor",
        specs: {
            "Марка / Модель": "ДМТЗ T-252",
            "Тип двигуна": "1-циліндровий, 4-тактний",
            "Потужність двигуна": "17,6 кВт (24,0 к.с.) при 2200 об/хв",
            "Колісна формула": "4х2",
            "Привод": "Кліноременева передача (4 ременя)",
            "Тип палива": "Дизельне",
            "Система запуску": "Ручний + Електричний стартер",
            "Блокування диф.": "+",
            "Шини передні": "7.00-12.0 (ялинка)",
            "Шини задні": "9.50-16.0 (ялинка)",
            "Об'єм двигуна, см³": "1230",
            "Охолодження": "Водяне радіаторне",
            "Трансмісія": "Шестерний редуктор",
            "КПП": "6 вперед / 2 назад (3+1)х2"
        }
    },
    {
        id: 5,
        name: "Трактор TERRA FORCE T-252",
        image: "TERRAFORCET-252.png",
        description: "Міні-трактор 4х2, 24 к.с., одноциліндровий двигун. Кліноременева передача. Аналог ДМТЗ T-252.",
        price: null,
        category: "tractor",
        iconCategory: "tractor",
        specs: {
            "Марка / Модель": "TERRA FORCE T-252",
            "Тип двигуна": "1-циліндровий, 4-тактний",
            "Потужність двигуна": "17,60 кВт (24,0 к.с.) при 2200 об/хв",
            "Колісна формула": "4х2",
            "Привод": "Кліноременева передача (4 ременя)",
            "Тип палива": "Дизельне",
            "Система запуску": "Ручний + Електричний стартер",
            "Блокування диф.": "+",
            "Шини передні": "7.00-12.0",
            "Шини задні": "9.50-16.0",
            "Об'єм двигуна, см³": "1230",
            "Охолодження": "Водяне радіаторне",
            "Трансмісія": "Шестерний редуктор",
            "КПП": "6 вперед / 2 назад (3+1)х2"
        }
    },
    {
        id: 6,
        name: "Трактор TERRA FORCE 554LUX",
        image: "TERRAFORCE554LUX.png",
        description: "Потужний колісний трактор 4х4, 50 к.с., 4-циліндровий двигун. Комплектація LUX. 8 передач вперед.",
        price: null,
        category: "tractor",
        iconCategory: "tractor",
        specs: {
            "Марка / Модель": "TERRA FORCE 554LUX",
            "Тип двигуна": "4-циліндровий, 4-тактний",
            "Потужність двигуна": "36,8 кВт (50,0 к.с.) при 2200 об/хв",
            "Колісна формула": "4х4",
            "Привод": "Пряма передача",
            "Тип палива": "Дизельне",
            "Система запуску": "Електричний стартер",
            "Блокування диф.": "+",
            "Шини передні": "8.30-20.0 (ялинка)",
            "Шини задні": "12.40-28.0 (ялинка)",
            "Об'єм двигуна, см³": "3170",
            "Оберти двигуна": "2350 об/хв",
            "Охолодження": "Водяне радіаторне",
            "Трансмісія": "Шестерний редуктор",
            "КПП": "8 вперед / 2 назад (4+1)х2"
        }
    },
    {
        id: 7,
        name: "Трактор EUROFENG 554LUX",
        image: "EUROFENG554LUX.png",
        description: "Колісний трактор 4х4, 50 к.с., 4-циліндровий двигун об'ємом 3170 см³. Комплектація LUX, 8 передач.",
        price: null,
        category: "tractor",
        iconCategory: "tractor",
        specs: {
            "Марка / Модель": "EUROFENG 554LUX",
            "Тип двигуна": "4-циліндровий, 4-тактний",
            "Потужність двигуна": "36,8 кВт (50,0 к.с.) при 2350 об/хв",
            "Колісна формула": "4х4",
            "Привод": "Пряма передача",
            "Тип палива": "Дизельне",
            "Система запуску": "Електричний стартер",
            "Блокування диф.": "+",
            "Шини передні": "8.30-20.0 (ялинка)",
            "Шини задні": "12.40-28.0 (ялинка)",
            "Об'єм двигуна, см³": "3170",
            "Охолодження": "Водяне радіаторне",
            "Трансмісія": "Шестерний редуктор",
            "КПП": "8 вперед / 2 назад (4+1)х2"
        }
    },
    {
        id: 8,
        name: "Ґрунтофреза ДМТЗ 141225",
        image: "ГрунтофрезаДМТЗ141225.png",
        description: "Навісна ґрунтофреза для міні-тракторів. 26 ножів, ширина обробки 1420 мм, глибина до 210 мм.",
        price: null,
        category: "attachment",
        iconCategory: "attachment",
        specs: {
            "Марка / Модель": "ДМТЗ 141225",
            "Технічний стан": "Новий",
            "Країна-виробник": "Китай",
            "Джерело живлення": "Міні-трактор колісний",
            "Операції": "Стандартна суха обробка ґрунту",
            "Конфігурація": "Горизонтальна",
            "Робочий інструмент": "Ножі",
            "Кількість ножів": "26 шт.",
            "Оберти, об/хв": "300",
            "Глибина обробки, мм": "80–210",
            "Ширина обробки, мм": "1420"
        }
    }
];

function getIconByCategory(categoryType) {
    switch(categoryType) {
        case 'tractor':
            return '<i class="fas fa-tractor"></i>';
        case 'combine':
            return '<i class="fas fa-wheat-awn"></i>';
        case 'attachment':
            return '<i class="fas fa-tools"></i>';
        default:
            return '<i class="fas fa-tachometer-alt"></i>';
    }
}

function formatPrice(price) {
    if (!price) return 'Ціна за запитом';
    return price.toLocaleString('uk-UA') + ' ₴';
}

let productModalInstance = null;

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('productModalLabel').innerText = product.name;
    document.getElementById('modalProductPrice').innerText = formatPrice(product.price);
    document.getElementById('modalProductDesc').innerText = product.description;

    const iconEl = document.getElementById('modalProductIcon');
    if (product.image) {
        iconEl.innerHTML = `<img src="${product.image}" alt="${product.name}" style="max-width:100%;max-height:220px;object-fit:contain;border-radius:0.75rem;">`;
    } else {
        iconEl.innerHTML = getIconByCategory(product.iconCategory);
    }

    const specsContainer = document.getElementById('modalProductSpecs');
    specsContainer.innerHTML = '';

    if (product.specs) {
        for (const [key, value] of Object.entries(product.specs)) {
            specsContainer.innerHTML += `
                <li class="list-group-item px-0 d-flex justify-content-between align-items-center bg-transparent border-bottom">
                    <span class="text-muted">${key}</span>
                    <span class="fw-medium text-end">${value}</span>
                </li>
            `;
        }
    } else {
        specsContainer.innerHTML = `<li class="list-group-item px-0 text-muted bg-transparent">Характеристики уточнюйте у менеджера</li>`;
    }

    if (!productModalInstance) {
        productModalInstance = new bootstrap.Modal(document.getElementById('productModal'));
    }
    productModalInstance.show();
}

function renderProducts(filterValue) {
    const container = document.getElementById('productsContainer');
    const noResultsDiv = document.getElementById('noResultsMessage');

    let filteredProducts = [];

    if (filterValue === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => product.category === filterValue);
    }

    if (filteredProducts.length === 0) {
        container.innerHTML = '';
        noResultsDiv.classList.remove('d-none');
        return;
    }

    noResultsDiv.classList.add('d-none');

    let productsHTML = '';
    filteredProducts.forEach(product => {
        let shortDesc = product.description;
        let priceLabel = product.price ? `від ${formatPrice(product.price)}` : 'Ціна за запитом';
        let imgHtml = product.image
            ? `<img src="${product.image}" alt="${product.name}" class="product-photo">`
            : `<i class="${getIconByCategory(product.iconCategory).match(/class="([^"]+)"/)[1]}" style="font-size:4.2rem;color:#3b7a3b;"></i>`;

        productsHTML += `
            <div class="col-md-6 col-lg-4 col-xl-3">
                <div class="product-card card h-100 border-0">
                    <div class="product-img" onclick="openProductModal(${product.id})" style="cursor: pointer;" title="Дивитись характеристики">
                        ${imgHtml}
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h5 class="product-title text-dark" onclick="openProductModal(${product.id})" style="cursor: pointer;">${product.name}</h5>
                        <p class="product-desc">${shortDesc}</p>
                        <div class="product-price">${priceLabel}</div>
                        <div class="mt-auto pt-2 d-flex flex-column gap-2">
                            <button onclick="openProductModal(${product.id})" class="btn btn-sm-custom w-100 text-center">
                                <i class="fas fa-list me-2"></i>Характеристики
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = productsHTML;
}

function setActiveFilterButton(activeFilterValue) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        const filterVal = btn.getAttribute('data-filter');
        if (filterVal === activeFilterValue) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const filterValue = this.getAttribute('data-filter');
            renderProducts(filterValue);
            setActiveFilterButton(filterValue);
            const catalogSection = document.getElementById('catalog');
            if (catalogSection && window.innerWidth < 992) {
                catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

function initSmoothScroll() {
    const catalogLink = document.querySelector('a[href="#catalog"]');
    if (catalogLink) {
        catalogLink.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector('#catalog');
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    }
    const contactLink = document.querySelector('a[href="#contact"]');
    if (contactLink) {
        contactLink.addEventListener('click', (e) => {
            e.preventDefault();
            const footer = document.querySelector('#contact');
            if (footer) footer.scrollIntoView({ behavior: 'smooth' });
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    initFilters();
    initSmoothScroll();
});
