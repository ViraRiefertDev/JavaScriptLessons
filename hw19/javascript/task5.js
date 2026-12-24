"use strict";
//Відображаємо картки товарів, які користувач може вибирати.
// Вибраний товар має зелену рамку (при кліку робити toogle
// з класом вибраного елемента)
{
    const notebooks = [
        {
            title: 'DELL 14S DS14270 Laptop - 14 Zoll - Intel',
            label: 'ТОП ПРОДАЖ',
            imgURl: '../img/ASSET_MMS_189676059.webp',
            price: 30999,
        },
        {
            title: 'ASUS X1607CA-MB178W - 16 Zoll - Intel',
            label: 'АКЦІЯ',
            imgURl: '../img/ASSET_MMS_178424345.webp',
            price: 19999,
        },
        {
            title: 'SAMSUNG Galaxy Book4 Edge, Copilot+ PC ',
            label: 'ТОП ПРОДАЖ',
            imgURl: '../img/ASSET_MMS_177838409.webp',
            price: 13999,
        },
        {
            title: 'ACER Aspire 16 AI (A16-11M-X64E) mit 120 Hz',
            label: 'ТОП ПРОДАЖ',
            imgURl: '../img/ASSET_MMS_188778481.webp',
            price: 39999,
        },
    ];
    function getProductCard(productData) {
        //product card
        const articleEl = document.createElement('article');
        articleEl.classList.add('product-card');
        //product label
        const productLabel = document.createElement('span');
        productLabel.classList.add('product-card__badge');
        if (productData.label === 'АКЦІЯ') {
            productLabel.classList.add('product-card__badge--sale');
        }
        productLabel.innerText = productData.label;
        articleEl.append(productLabel);
        //img
        const image = document.createElement('img');
        image.classList.add('product-card__image');
        image.src = productData.imgURl;
        image.alt = productData.title;
        articleEl.append(image);
        //title
        const title = document.createElement('h3');
        title.classList.add('product-card__title');
        title.innerText = productData.title;
        articleEl.append(title);
        //price
        const price = document.createElement('div');
        price.classList.add('product-card__price');
        const priceSpan = document.createElement('span');
        priceSpan.innerText = '₴';
        price.innerText = productData.price.toLocaleString('uk-UA');
        price.append(priceSpan);
        articleEl.append(price);
        return articleEl;
    }
    function renderProducts(products, container) {
        for (const product of products) {
            const productEl = getProductCard(product);
            container.append(productEl);
        }
    }
    function clickHandler(event) {
        const targetElement = event.target;
        if (targetElement instanceof HTMLElement) {
            const productCard = targetElement.closest('.product-card');
            productCard === null || productCard === void 0 ? void 0 : productCard.classList.toggle('product-card--selected');
        }
    }
    const container = document.querySelector('.products-container');
    renderProducts(notebooks, container);
    container.addEventListener('click', clickHandler);
}
