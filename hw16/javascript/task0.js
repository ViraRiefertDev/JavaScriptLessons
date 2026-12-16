"use strict";
//   	Піцерія
// Клас із полями #ingredients і #orders. Замовлення можливі, якщо є інгредієнти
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
var _Pizzeria_instances, _Pizzeria_ingredients, _Pizzeria_orders, _Pizzeria_getNewId, _Pizzeria_initIngredients_set, _Pizzeria_normalizeIngredients, _Pizzeria_createIdFunc, _Pizzeria_generateNewOrder, _Pizzeria_areAllIngredientsAvailable;
if (confirm('Почати тестування?')) {
    class Pizzeria {
        constructor(initIngredients) {
            _Pizzeria_instances.add(this);
            _Pizzeria_ingredients.set(this, []);
            _Pizzeria_orders.set(this, []);
            _Pizzeria_getNewId.set(this, void 0);
            __classPrivateFieldSet(this, _Pizzeria_instances, initIngredients, "a", _Pizzeria_initIngredients_set);
            __classPrivateFieldSet(this, _Pizzeria_getNewId, __classPrivateFieldGet(this, _Pizzeria_instances, "m", _Pizzeria_createIdFunc).call(this), "f");
        }
        get ingredients() {
            return __classPrivateFieldGet(this, _Pizzeria_ingredients, "f").join(`\n`);
        }
        placeOrder(ingredients) {
            if (ingredients.length === 0)
                throw new Error('Нема інгредіентів');
            const normalizedIngredients = __classPrivateFieldGet(this, _Pizzeria_instances, "m", _Pizzeria_normalizeIngredients).call(this, ingredients);
            if (!__classPrivateFieldGet(this, _Pizzeria_instances, "m", _Pizzeria_areAllIngredientsAvailable).call(this, normalizedIngredients)) {
                throw new Error(`Замовлення не можливе, не всі інгредіенти є`);
            }
            const newOrder = __classPrivateFieldGet(this, _Pizzeria_instances, "m", _Pizzeria_generateNewOrder).call(this, normalizedIngredients);
            __classPrivateFieldGet(this, _Pizzeria_orders, "f").push(newOrder);
        }
        toString() {
            return __classPrivateFieldGet(this, _Pizzeria_orders, "f")
                .map((order) => {
                let resultString = `Замовлення №${order.id}:\n Інгрідієнти:\n `;
                resultString += order.ingredients.join(`\n`);
                resultString += `\n--------------`;
                return resultString;
            })
                .join('\n');
        }
    }
    _Pizzeria_ingredients = new WeakMap(), _Pizzeria_orders = new WeakMap(), _Pizzeria_getNewId = new WeakMap(), _Pizzeria_instances = new WeakSet(), _Pizzeria_initIngredients_set = function _Pizzeria_initIngredients_set(initIngredients) {
        if (initIngredients.length === 0)
            throw new Error('Масив інгрідієнтів пустий! Об"єкт не створен!');
        __classPrivateFieldSet(this, _Pizzeria_ingredients, __classPrivateFieldGet(this, _Pizzeria_instances, "m", _Pizzeria_normalizeIngredients).call(this, initIngredients), "f");
    }, _Pizzeria_normalizeIngredients = function _Pizzeria_normalizeIngredients(ingredients) {
        return ingredients.map((ingredient) => ingredient.trim().toLowerCase());
    }, _Pizzeria_createIdFunc = function _Pizzeria_createIdFunc() {
        let idNumber = 0;
        return () => ++idNumber;
    }, _Pizzeria_generateNewOrder = function _Pizzeria_generateNewOrder(ingredients) {
        return {
            id: __classPrivateFieldGet(this, _Pizzeria_getNewId, "f").call(this),
            ingredients: ingredients,
        };
    }, _Pizzeria_areAllIngredientsAvailable = function _Pizzeria_areAllIngredientsAvailable(ingredients) {
        return ingredients.every((ingredient) => __classPrivateFieldGet(this, _Pizzeria_ingredients, "f").includes(ingredient));
    };
    const ingredients = [
        'Cheese',
        'Tomato',
        'Ham',
        'Mushrooms',
        'Salami',
        'Onion',
        'Olives',
        'Pineapple',
        'Bacon',
        'Mozzarella',
    ];
    const pizzeria = new Pizzeria(ingredients);
    console.log('===== ПОЧАТОК ТЕСТУВАННЯ =====');
    // TEST-01 — Створення піцерії
    console.log('TEST-01: Доступні інгредієнти');
    console.log(pizzeria.ingredients);
    // TEST-02 — Коректне замовлення
    console.log('TEST-02: Коректне замовлення');
    try {
        pizzeria.placeOrder(['Cheese', 'Tomato', 'Ham']);
        console.log('Замовлення успішно створено');
    }
    catch (error) {
        console.error(error.message);
    }
    // TEST-03 — Нормалізація інгредієнтів
    console.log('TEST-03: Нормалізація інгредієнтів');
    try {
        pizzeria.placeOrder(['  CHEESE  ', 'tOmAtO', ' OLIVES']);
        console.log('Замовлення успішно створено');
    }
    catch (error) {
        console.error(error.message);
    }
    // TEST-04 — Недоступний інгредієнт
    console.log('TEST-04: Недоступний інгредієнт');
    try {
        pizzeria.placeOrder(['Cheese', 'Banana']);
        console.error('ПОМИЛКА: Замовлення не повинно бути створено');
    }
    catch (error) {
        console.log('Очікувана помилка:', error.message);
    }
    // TEST-05 — Порожнє замовлення
    console.log('TEST-05: Порожнє замовлення');
    try {
        pizzeria.placeOrder([]);
        console.error('ПОМИЛКА: Замовлення не повинно бути створено');
    }
    catch (error) {
        console.log('Очікувана помилка:', error.message);
    }
    // TEST-06 — Генерація ID після невдалих замовлень
    console.log('TEST-06: Генерація ID');
    try {
        pizzeria.placeOrder(['Salami', 'Mozzarella']);
        console.log('Замовлення успішно створено');
        console.log('Очікуваний ID замовлення: 3');
    }
    catch (error) {
        console.error(error.message);
    }
    // TEST-07 — Захист початкового масиву інгредієнтів
    console.log('TEST-07: Захист інкапсуляції інгредієнтів');
    ingredients.push('Banana');
    ingredients[0] = 'Apple';
    console.log('Змінений зовнішній масив:', ingredients);
    console.log('Інгредієнти піцерії:');
    console.log(pizzeria.ingredients);
    console.log('Очікування: banana та apple відсутні, cheese залишився');
    // TEST-08 — Захист масиву інгредієнтів замовлення
    console.log('TEST-08: Захист інкапсуляції замовлення');
    const orderIngredients = ['Bacon', 'Onion'];
    try {
        pizzeria.placeOrder(orderIngredients);
        orderIngredients.push('Banana');
        orderIngredients[0] = 'Apple';
        console.log('Змінений зовнішній масив:', orderIngredients);
        console.log('Очікування: замовлення №4 містить bacon та onion');
    }
    catch (error) {
        console.error(error.message);
    }
    // TEST-09 — Незалежність екземплярів класу
    console.log('TEST-09: Незалежність екземплярів');
    const secondPizzeria = new Pizzeria(['Cheese', 'Tomato']);
    try {
        secondPizzeria.placeOrder(['Cheese', 'Tomato']);
        console.log('Замовлення другої піцерії:');
        console.log(secondPizzeria.toString());
        console.log('Очікуваний ID: 1');
    }
    catch (error) {
        console.error(error.message);
    }
    // TEST-10 — Створення піцерії без інгредієнтів
    console.log('TEST-10: Створення піцерії без інгредієнтів');
    try {
        const emptyPizzeria = new Pizzeria([]);
        console.error('ПОМИЛКА: Піцерія не повинна бути створена');
    }
    catch (error) {
        console.log('Очікувана помилка:', error.message);
    }
    // TEST-11 — Виведення всіх замовлень
    console.log('TEST-11: Історія замовлень');
    console.log(pizzeria.toString());
    alert(pizzeria);
    console.log('===== КІНЕЦЬ ТЕСТУВАННЯ =====');
}
