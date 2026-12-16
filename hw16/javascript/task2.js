"use strict";
//Задача 2. Створити клас Money для роботи з грошовими сумами.
// Сума повинна зберігатися у вигляді доларового еквіваленту.
// Реалізувати методи додавання/вилучення грошової маси, вказуючи необхідну суму у гривнях,
// та визначення курсу долара, при якому сума у гривнях збільшиться на 100.
// Курс долара зберігати в окремому полі.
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
var _Money_instances, _Money_balanceInUsd, _Money_exchangeRate, _Money_initBalanceInUsd_set, _Money_initExchangeRate_set, _Money_convertUahToUsd, _Money_convertUsdToUah;
if (confirm('Почати тестування?')) {
    class Money {
        constructor(initBalanceInUah, initExchangeRate) {
            _Money_instances.add(this);
            _Money_balanceInUsd.set(this, 0);
            _Money_exchangeRate.set(this, 0);
            __classPrivateFieldSet(this, _Money_instances, initExchangeRate, "a", _Money_initExchangeRate_set);
            __classPrivateFieldSet(this, _Money_instances, initBalanceInUah, "a", _Money_initBalanceInUsd_set);
        }
        get balanceInUah() {
            return __classPrivateFieldGet(this, _Money_instances, "m", _Money_convertUsdToUah).call(this, __classPrivateFieldGet(this, _Money_balanceInUsd, "f"));
        }
        get exchangeRate() {
            return __classPrivateFieldGet(this, _Money_exchangeRate, "f");
        }
        deposit(amountInUah) {
            if (amountInUah <= 0)
                throw Error(`Кількість грошей повинна бути додатнім числом!`);
            __classPrivateFieldSet(this, _Money_balanceInUsd, __classPrivateFieldGet(this, _Money_balanceInUsd, "f") + __classPrivateFieldGet(this, _Money_instances, "m", _Money_convertUahToUsd).call(this, amountInUah), "f");
        }
        withdraw(amountInUah) {
            if (amountInUah <= 0)
                throw Error(`Кількість знімаємих грошей повинна бути додатнім числом!`);
            const newBalance = __classPrivateFieldGet(this, _Money_balanceInUsd, "f") - __classPrivateFieldGet(this, _Money_instances, "m", _Money_convertUahToUsd).call(this, amountInUah);
            if (newBalance < 0)
                throw new Error(`Недостатньо грошей на балансі. Ваш баланс ${this.balanceInUah.toFixed(2)}`);
            __classPrivateFieldSet(this, _Money_balanceInUsd, newBalance, "f");
        }
        getRequiredExchangeRate() {
            if (__classPrivateFieldGet(this, _Money_balanceInUsd, "f") === 0)
                throw new Error('У вас немає грошей на балансі!');
            const targetBalanceInUah = __classPrivateFieldGet(this, _Money_instances, "m", _Money_convertUsdToUah).call(this, __classPrivateFieldGet(this, _Money_balanceInUsd, "f")) + 100;
            return targetBalanceInUah / __classPrivateFieldGet(this, _Money_balanceInUsd, "f");
        }
        toString() {
            return `Поточний курс долара: ${__classPrivateFieldGet(this, _Money_exchangeRate, "f").toFixed(2)}. Ваш баланс у доларах ${__classPrivateFieldGet(this, _Money_balanceInUsd, "f").toFixed(2)}. Ваш баланс у гривнях ${this.balanceInUah.toFixed(2)}`;
        }
    }
    _Money_balanceInUsd = new WeakMap(), _Money_exchangeRate = new WeakMap(), _Money_instances = new WeakSet(), _Money_initBalanceInUsd_set = function _Money_initBalanceInUsd_set(initBalanceInUah) {
        if (initBalanceInUah < 0)
            throw Error(`Баланс не може бути від'емним числом!`);
        __classPrivateFieldSet(this, _Money_balanceInUsd, __classPrivateFieldGet(this, _Money_instances, "m", _Money_convertUahToUsd).call(this, initBalanceInUah), "f");
    }, _Money_initExchangeRate_set = function _Money_initExchangeRate_set(initExchangeRate) {
        if (initExchangeRate <= 0)
            throw Error(`Курс долара повинен бути > 0!`);
        __classPrivateFieldSet(this, _Money_exchangeRate, initExchangeRate, "f");
    }, _Money_convertUahToUsd = function _Money_convertUahToUsd(amountInUah) {
        return amountInUah / __classPrivateFieldGet(this, _Money_exchangeRate, "f");
    }, _Money_convertUsdToUah = function _Money_convertUsdToUah(amountInUsd) {
        return amountInUsd * __classPrivateFieldGet(this, _Money_exchangeRate, "f");
    };
    console.log('===== ТЕСТУВАННЯ MONEY =====');
    const money = new Money(4000, 40);
    console.log('\nТест 1. Створення об’єкта');
    console.log(money.toString());
    console.log('Очікується: 100 USD, 4000 UAH, курс 40');
    console.log('\nТест 2. Поповнення балансу');
    money.deposit(800);
    console.log(money.toString());
    console.log('Очікується: 120 USD, 4800 UAH');
    console.log('\nТест 3. Зняття грошей');
    money.withdraw(800);
    console.log(money.toString());
    console.log('Очікується: 100 USD, 4000 UAH');
    console.log('\nТест 4. Розрахунок необхідного курсу');
    console.log(money.getRequiredExchangeRate());
    console.log('Очікується: 41');
    console.log('\nТест 5. Перевірка незмінності курсу');
    console.log(money.exchangeRate);
    console.log('Очікується: 40');
    console.log('\nТест 6. Недостатньо грошей');
    try {
        money.withdraw(5000);
        console.error('ПОМИЛКА: виняток не виник');
    }
    catch (error) {
        console.log(String(error));
    }
    console.log('Баланс після помилки:', money.balanceInUah);
    console.log('Очікується: 4000');
    console.log('\nТест 7. Некоректне поповнення');
    try {
        money.deposit(-100);
        console.error('ПОМИЛКА: виняток не виник');
    }
    catch (error) {
        console.log(String(error));
    }
    console.log('\nТест 8. Некоректне зняття');
    try {
        money.withdraw(0);
        console.error('ПОМИЛКА: виняток не виник');
    }
    catch (error) {
        console.log(String(error));
    }
    console.log('\nТест 9. Некоректний початковий баланс');
    try {
        new Money(-100, 40);
        console.error('ПОМИЛКА: виняток не виник');
    }
    catch (error) {
        console.log(String(error));
    }
    console.log('\nТест 10. Некоректний курс');
    try {
        new Money(4000, 0);
        console.error('ПОМИЛКА: виняток не виник');
    }
    catch (error) {
        console.log(String(error));
    }
    console.log('\nТест 11. Зняття всього балансу');
    money.withdraw(4000);
    console.log(money.toString());
    console.log('Очікується: 0 USD, 0 UAH');
    console.log('\nТест 12. Розрахунок курсу при нульовому балансі');
    try {
        money.getRequiredExchangeRate();
        console.error('ПОМИЛКА: виняток не виник');
    }
    catch (error) {
        console.log(String(error));
    }
    console.log('\nТест 13. Дробовий курс та сума');
    const money2 = new Money(4150, 41.5);
    money2.deposit(20.75);
    console.log(money2.toString());
    console.log('Очікується: 100.50 USD, 4170.75 UAH');
    console.log('\nТест 14. Незалежність об’єктів');
    console.log('Перший об’єкт:', money.balanceInUah);
    console.log('Другий об’єкт:', money2.balanceInUah);
    console.log('Очікується: 0 та 4170.75');
    console.log('\n===== ТЕСТУВАННЯ ЗАВЕРШЕНО =====');
}
