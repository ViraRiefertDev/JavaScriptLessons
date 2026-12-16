"use strict";
//   	Наплічник
// Клас із полями #weight і #items. Дозвольте додавати предмети, якщо вага не перевищує 10 кг.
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
var _a, _b, _c;
var _Backpack_instances, _Backpack_weight, _Backpack_items, _Backpack_maxWeight, _Backpack_initMaxWeight_set;
if (confirm('Почати тестування?')) {
    class Backpack {
        constructor(initMaxWeight) {
            _Backpack_instances.add(this);
            _Backpack_weight.set(this, 0);
            _Backpack_items.set(this, []);
            _Backpack_maxWeight.set(this, 0);
            __classPrivateFieldSet(this, _Backpack_instances, initMaxWeight, "a", _Backpack_initMaxWeight_set);
        }
        getRemainingWeight() {
            return __classPrivateFieldGet(this, _Backpack_maxWeight, "f") - __classPrivateFieldGet(this, _Backpack_weight, "f");
        }
        addItem(item) {
            if (!Number.isFinite(item.weight)) {
                throw new Error(`Предмет не додан у наплічник. Вага предмета повинна бути числом`);
            }
            if (item.weight <= 0) {
                throw new Error(`Предмет не додан у наплічник. Вага предмета не може бути <= 0`);
            }
            if (item.weight > this.getRemainingWeight()) {
                throw new Error(`Предмет не додан у наплічник. Перевищення ваги. Можно додати предмет вагою не більше ${this.getRemainingWeight()}`);
            }
            __classPrivateFieldGet(this, _Backpack_items, "f").push(Object.assign({}, item));
            __classPrivateFieldSet(this, _Backpack_weight, __classPrivateFieldGet(this, _Backpack_weight, "f") + item.weight, "f");
        }
        toString() {
            let stringMessage = `Максимальна вага наплічника ${__classPrivateFieldGet(this, _Backpack_maxWeight, "f")}\n`;
            if (__classPrivateFieldGet(this, _Backpack_items, "f").length === 0) {
                stringMessage += 'Наплічник пустий...';
            }
            else {
                stringMessage += __classPrivateFieldGet(this, _Backpack_items, "f").map((item) => `${item.title}: ${item.weight}kg`).join(`\n`);
                stringMessage += `\n-------\n Ще доступно: ${this.getRemainingWeight()} кг.`;
            }
            return stringMessage;
        }
    }
    _Backpack_weight = new WeakMap(), _Backpack_items = new WeakMap(), _Backpack_maxWeight = new WeakMap(), _Backpack_instances = new WeakSet(), _Backpack_initMaxWeight_set = function _Backpack_initMaxWeight_set(newMaxWeight) {
        if (!Number.isFinite(newMaxWeight)) {
            throw new Error('Максимальна вага наплічника повинна бути скінченним числом');
        }
        if (newMaxWeight <= 0) {
            throw new Error('Вага наплічника повинна бути більше 0');
        }
        __classPrivateFieldSet(this, _Backpack_maxWeight, newMaxWeight, "f");
    };
    const maxWeight = parseInt((_a = prompt(`Введіть максимальну вагу наплічника`, '10')) !== null && _a !== void 0 ? _a : '10');
    try {
        const backpack = new Backpack(maxWeight);
        alert(backpack);
        while (backpack.getRemainingWeight() > 0) {
            const isAddItem = confirm(`хочете додати предмет у наплічник? Залишилось ${backpack.getRemainingWeight()}kg. `);
            if (!isAddItem) {
                break;
            }
            else {
                const title = (_b = prompt('Введіть назву предмета:')) !== null && _b !== void 0 ? _b : 'noName';
                const weight = parseInt((_c = prompt(`Введіть вагу предмету: `, '1')) !== null && _c !== void 0 ? _c : '1');
                const item = {
                    title,
                    weight,
                };
                try {
                    backpack.addItem(item);
                }
                catch (error) {
                    alert(`Предмет НЕ додан! ${error.message}`);
                }
            }
        }
        alert(backpack);
    }
    catch (error) {
        alert(`У створенні наплічника Відмовлено: ${error.message}`);
    }
}
