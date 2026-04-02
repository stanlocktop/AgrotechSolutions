const products = [
    {
        id: 1,
        name: "Трактор XVZ 250",
        description: "Потужний 350 к.с., довжина з гідрокраном 3,2 м. Ідеальний для великих полів.",
        price: 6200000,
        category: "tractor",
        iconCategory: "tractor",
        specs: { "Потужність": "350 к.с.", "Довжина": "3.2 м", "Двигун": "Дизельний, 9.0 л", "Привід": "4x4", "Вага": "12 500 кг" }
    },
    {
        id: 2,
        name: "Трактор ZX 180",
        description: "Модель 330 к.с., подовжена база, система автоматичного керування навісним.",
        price: 5750000,
        category: "tractor",
        iconCategory: "tractor",
        specs: { "Потужність": "330 к.с.", "База": "Подовжена", "Керування": "GPS Auto", "Коробка передач": "PowerShift" }
    },
    {
        id: 3,
        name: "Комбайн Agro-5000",
        description: "Рентгенівський аналіз урожаю, підвищена пропускна здатність 12 кг/с.",
        price: 3200000,
        category: "combine",
        iconCategory: "combine",
        specs: { "Пропускна здатність": "12 кг/с", "Об'єм бункера": "9 000 л", "Ширина жатки": "7.5 м", "Аналіз": "Рентгенівський" }
    },
    {
        id: 4,
        name: "Комбайн Harvest Pro",
        description: "Рельсовий гумовий комплекс, швидкісне збирання до 15 га/год.",
        price: 4500000,
        category: "combine",
        iconCategory: "combine",
        specs: { "Продуктивність": "до 15 га/год", "Об'єм бункера": "11 000 л", "Ходова частина": "Напівгусенична", "Двигун": "420 к.с." }
    },
    {
        id: 5,
        name: "Плуг ПН-4",
        description: "Напівнавісний оборотний плуг, глибина оранки до 35 см, 4 корпуси.",
        price: 240000,
        category: "attachment",
        iconCategory: "attachment",
        specs: { "Кількість корпусів": "4", "Глибина оранки": "до 35 см", "Робоча ширина": "1.6 м", "Тип": "Напівнавісний оборотний" }
    },
    {
        id: 6,
        name: "Косилка RM-320",
        description: "Роторна косилка для зернових та трав, ширина захвату 3,2 м.",
        price: 315000,
        category: "attachment",
        iconCategory: "attachment",
        specs: { "Ширина захвату": "3.2 м", "Тип": "Роторна", "Продуктивність": "до 4 га/год", "Вага": "850 кг" }
    },
    {
        id: 7,
        name: "Обприскувач Sprayer 3000",
        description: "Штанговий оприскувач з комп'ютерним контролем норми витрати, бак 3000 л.",
        price: 570000,
        category: "attachment",
        iconCategory: "attachment",
        specs: { "Об'єм бака": "3000 л", "Ширина штанги": "24 м", "Контроль": "Комп'ютерний", "Насос": "250 л/хв" }
    },
    {
        id: 8,
        name: "Обприскувач FS-3000",
        description: "Самохідний агрегат для точного внесення добрив, система GPS.",
        price: 430000,
        category: "attachment",
        iconCategory: "attachment",
        specs: { "Об'єм бака": "3000 л", "Швидкість": "до 25 км/год", "Навігація": "GPS", "Кліренс": "1.5 м" }
    }
];

function getIconByCategory(categoryType) {
    switch(categoryType) {
        case 'tractor':
            return '<i class="fas fa-tractor"></i>';
        case 'combine':
            return '<i class="fas fa-wheat-awn"></i>';
        case 'attachment':
            return '<i class="fas fa-plow"></i>';
        default:
            return '<i class="fas fa-tachometer-alt"></i>';
    }
}

function formatPrice(price) {
    return price.toLocaleString('uk-UA') + ' ₴';
}

let productModalInstance = null;

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Заполняем данные
    document.getElementById('productModalLabel').innerText = product.name;
    document.getElementById('modalProductPrice').innerText = formatPrice(product.price);
    document.getElementById('modalProductDesc').innerText = product.description;
    document.getElementById('modalProductIcon').innerHTML = getIconByCategory(product.iconCategory);
    
    // Заполняем характеристики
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

    // Показываем окно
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
        let iconHtml = getIconByCategory(product.iconCategory);
        let shortDesc = product.description;
        
        productsHTML += `
            <div class="col-md-6 col-lg-4 col-xl-3">
                <div class="product-card card h-100 border-0">
                    <div class="product-img" onclick="openProductModal(${product.id})" style="cursor: pointer;" title="Дивитись характеристики">
                        ${iconHtml}
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h5 class="product-title text-dark" onclick="openProductModal(${product.id})" style="cursor: pointer;">${product.name}</h5>
                        <p class="product-desc">${shortDesc}</p>
                        <div class="product-price">від ${formatPrice(product.price)}</div>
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

    const allTelLinks = document.querySelectorAll('a[href^="tel:"]');
    allTelLinks.forEach(link => {
        if (link.getAttribute('href') !== 'tel:+380630589036') {
            link.setAttribute('href', 'tel:+380630589036');
        }
    });
    const mailLinks = document.querySelectorAll('a[href^="mailto:"]');
    mailLinks.forEach(link => {
        if (link.getAttribute('href') !== 'mailto:agrotechsolution7@gmail.com') {
            link.setAttribute('href', 'mailto:agrotechsolution7@gmail.com');
        }
    });
});