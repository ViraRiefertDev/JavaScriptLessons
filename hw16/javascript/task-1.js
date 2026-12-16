"use strict";
//   	Магазин
// Клас із полями #stock (масив з товарами (назва, кількість)) і #revenue.
// Дозвольте продавати товар, якщо є запас.
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _a;
var _Storage_instances, _Storage_stock, _Storage_revenue, _Storage_initStock_set, _Storage_getTotalPrice, _Storage_getCountOfProducts;
if (confirm('Почати тестування?')) {
    class Storage {
        constructor(initProductArr) {
            _Storage_instances.add(this);
            _Storage_stock.set(this, []);
            _Storage_revenue.set(this, 0);
            __classPrivateFieldSet(this, _Storage_instances, initProductArr, "a", _Storage_initStock_set);
        }
        get revenue() {
            return __classPrivateFieldGet(this, _Storage_revenue, "f");
        }
        sellProduct(productName, productAmount) {
            const product = __classPrivateFieldGet(this, _Storage_stock, "f").find((el) => el.name === productName.trim().toLowerCase());
            if (!product)
                throw new Error(`Вибачайте товару ${productName} в нас немає`);
            if (productAmount <= 0)
                throw new Error(`Запит скасовано! Кількість товару не може бути <= 0`);
            if (!Number.isInteger(productAmount))
                throw new Error(`Запит скасовано! Кількість товару повинна бути цілим числом`);
            if (product.amount < productAmount)
                throw new Error(`Запит скасовано! На складі залишилось тільки ${product.amount} одиниць цього товару.`);
            product.amount -= productAmount;
            __classPrivateFieldSet(this, _Storage_revenue, __classPrivateFieldGet(this, _Storage_revenue, "f") + __classPrivateFieldGet(this, _Storage_instances, "m", _Storage_getTotalPrice).call(this, product.price, productAmount), "f");
        }
        getAvailableProductsNames() {
            return __classPrivateFieldGet(this, _Storage_stock, "f")
                .filter((product) => product.amount > 0)
                .map((product) => product.name)
                .join(`\n`);
        }
        toString() {
            return `Кількість товарів в магазині: ${__classPrivateFieldGet(this, _Storage_instances, "m", _Storage_getCountOfProducts).call(this)}.\n Загальна виручка: ${__classPrivateFieldGet(this, _Storage_revenue, "f")} грн.`;
        }
    }
    _Storage_stock = new WeakMap(), _Storage_revenue = new WeakMap(), _Storage_instances = new WeakSet(), _Storage_initStock_set = function _Storage_initStock_set(initProductArr) {
        const initStock = [];
        initProductArr.forEach((product) => {
            if (!Number.isInteger(product.amount) ||
                product.amount <= 0 ||
                !Number.isFinite(product.price) ||
                product.price <= 0) {
                throw new Error(`Дані у товарі з назвою ${product.name} не коректні`);
            }
            const normalizedProduct = {
                name: product.name.trim().toLowerCase(),
                amount: product.amount,
                price: product.price,
            };
            initStock.push(normalizedProduct);
        });
        __classPrivateFieldSet(this, _Storage_stock, initStock, "f");
    }, _Storage_getTotalPrice = function _Storage_getTotalPrice(productPrice, productAmount) {
        return productPrice * productAmount;
    }, _Storage_getCountOfProducts = function _Storage_getCountOfProducts() {
        return __classPrivateFieldGet(this, _Storage_stock, "f").reduce((sum, product) => product.amount + sum, 0);
    };
    const products = [
        { name: 'Apple', amount: 5, price: 25 },
        { name: 'Banana', amount: 8, price: 35 },
        { name: 'Milk', amount: 1, price: 45 },
        { name: 'Bread', amount: 3, price: 32 },
        { name: 'Cheese', amount: 4, price: 120 },
        { name: 'Eggs', amount: 10, price: 7 },
        { name: 'Butter', amount: 1, price: 95 },
        { name: 'Tomato', amount: 7, price: 28 },
        { name: 'Potato', amount: 6, price: 15 },
        { name: 'Cucumber', amount: 2, price: 22 },
    ];
    try {
        const storage = new Storage(products);
        console.log(storage.getAvailableProductsNames());
        alert(storage);
        while (true) {
            const isBuyProduct = confirm(`хочете купити щось в нашому магазині?`);
            console.log(isBuyProduct);
            if (!isBuyProduct) {
                break;
            }
            const productTitle = prompt(`${storage.getAvailableProductsNames()} Введіть назву товару:`, 'Milk');
            const productAmount = parseFloat((_a = prompt(`Введіть кількість товару`)) !== null && _a !== void 0 ? _a : '');
            if (productTitle && productAmount) {
                try {
                    storage.sellProduct(productTitle, productAmount);
                    alert(`Товар ${productTitle} успішно куплен. Дякуємо за покупку!`);
                }
                catch (error) {
                    alert(error.message);
                }
            }
        }
        alert(storage);
    }
    catch (error) {
        alert(error.message);
    }
}
