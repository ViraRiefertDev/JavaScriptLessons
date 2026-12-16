"use strict";
// Задача 3. Об’єкт “Фірма” (використати члени-класи)
//* поля
// назва фірми;
// дата заснування (рік, місяць);
// послуги (назва послуги, вартість, термін виконання);
// адреси філіалів (країна, місто, вулиця, номер будинку);
//* методи
// визначення кількості років існування фірми;
// виведення всіх філіалів фірми у вказаному місті;
// виведення на екран послуг, що можуть бути виконані за вказану суму грошей та вказаний термін часу;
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
var _FoundationDate_instances, _FoundationDate_year, _FoundationDate_month, _FoundationDate_minYear, _FoundationDate_date_set, _FoundationDate_getCurrentDate, _Service_price, _Service_durationInDays;
if (confirm('Почати тестування?')) {
    class FoundationDate {
        constructor(foundationDate) {
            _FoundationDate_instances.add(this);
            _FoundationDate_year.set(this, 0);
            _FoundationDate_month.set(this, 0);
            _FoundationDate_minYear.set(this, 1800);
            __classPrivateFieldSet(this, _FoundationDate_instances, foundationDate, "a", _FoundationDate_date_set);
        }
        get year() {
            return __classPrivateFieldGet(this, _FoundationDate_year, "f");
        }
        get month() {
            return __classPrivateFieldGet(this, _FoundationDate_month, "f");
        }
        getYearsOfExistence() {
            const { year: currentYear, month: currentMonth } = __classPrivateFieldGet(this, _FoundationDate_instances, "m", _FoundationDate_getCurrentDate).call(this);
            let yearsOfExistence = currentYear - this.year;
            if (currentMonth < this.month)
                yearsOfExistence -= 1;
            return yearsOfExistence;
        }
        toString() {
            return `Дата заснування фірми: ${__classPrivateFieldGet(this, _FoundationDate_month, "f")}.${this.year}`;
        }
    }
    _FoundationDate_year = new WeakMap(), _FoundationDate_month = new WeakMap(), _FoundationDate_minYear = new WeakMap(), _FoundationDate_instances = new WeakSet(), _FoundationDate_date_set = function _FoundationDate_date_set({ year, month }) {
        const { year: currentYear, month: currentMonth } = __classPrivateFieldGet(this, _FoundationDate_instances, "m", _FoundationDate_getCurrentDate).call(this);
        if (!Number.isInteger(month) || month < 1 || month > 12)
            throw new Error(`Місяць повинен бути цілим числом від 1 до 12!`);
        if (!Number.isInteger(year) || year < __classPrivateFieldGet(this, _FoundationDate_minYear, "f") || year > currentYear)
            throw new Error(`Рік повинен бути цілим числом від ${__classPrivateFieldGet(this, _FoundationDate_minYear, "f")} до ${currentYear}`);
        if (year === currentYear) {
            if (month > currentMonth)
                throw new Error(`Дата Заснування фірми не може бути у майбутньому. Зараз ${currentMonth}.${currentYear}`);
        }
        __classPrivateFieldSet(this, _FoundationDate_month, month, "f");
        __classPrivateFieldSet(this, _FoundationDate_year, year, "f");
    }, _FoundationDate_getCurrentDate = function _FoundationDate_getCurrentDate() {
        const currentDate = new Date();
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;
        return { year, month };
    };
    class Service {
        constructor({ name, price, durationInDays }) {
            _Service_price.set(this, 0);
            _Service_durationInDays.set(this, 0);
            this.name = name;
            this.price = price;
            this.durationInDays = durationInDays;
        }
        set price(initPrice) {
            if (initPrice < 0)
                throw new Error('Ціна послуги не може бути < 0');
            __classPrivateFieldSet(this, _Service_price, initPrice, "f");
        }
        get price() {
            return __classPrivateFieldGet(this, _Service_price, "f");
        }
        set durationInDays(initDurationInDays) {
            if (!Number.isInteger(initDurationInDays) || initDurationInDays <= 0)
                throw new Error(`Термнін виконання має бути додатнім  і цілим числом`);
            __classPrivateFieldSet(this, _Service_durationInDays, initDurationInDays, "f");
        }
        get durationInDays() {
            return __classPrivateFieldGet(this, _Service_durationInDays, "f");
        }
        toString() {
            return `Послуга: ${this.name} - Вартість послуги: ${this.price} - термін виконання: ${this.durationInDays}`;
        }
    }
    _Service_price = new WeakMap(), _Service_durationInDays = new WeakMap();
    class FilialAddress {
        constructor({ country, city, street, houseNumber }) {
            this.country = country;
            this.city = city;
            this.street = street;
            this.houseNumber = houseNumber;
        }
        toString() {
            return `Адреса філіалу: ${this.street} ${this.houseNumber}. ${this.city} - ${this.country}`;
        }
    }
    class Firma {
        constructor(initData) {
            this.name = initData.name;
            this.foundationDate = new FoundationDate(initData.foundationDate);
            this.services = initData.services.map((service) => new Service(service));
            this.branches = initData.filialAddresses.map((address) => new FilialAddress(address));
        }
        getYearsOfExistence() {
            return this.foundationDate.getYearsOfExistence();
        }
        getBranchesByCity(city) {
            return this.branches
                .filter((branch) => branch.city.toLowerCase() === city.toLowerCase())
                .map((branch) => new FilialAddress(branch));
        }
        getAvailableServices(maxBudget, maxDurationDays) {
            return this.services
                .filter((service) => service.price <= maxBudget && service.durationInDays <= maxDurationDays)
                .map((service) => new Service(service));
        }
    }
    // ========================================
    // ТЕСТОВІ ДАНІ
    // ========================================
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;
    const firmaData = {
        name: 'Digital Solutions',
        foundationDate: {
            year: currentYear - 10,
            month: currentMonth,
        },
        services: [
            {
                name: 'Consultation',
                price: 100,
                durationInDays: 1,
            },
            {
                name: 'Web Design',
                price: 500,
                durationInDays: 5,
            },
            {
                name: 'Frontend Development',
                price: 1000,
                durationInDays: 10,
            },
            {
                name: 'SEO',
                price: 300,
                durationInDays: 7,
            },
            {
                name: 'Logo Design',
                price: 200,
                durationInDays: 3,
            },
        ],
        filialAddresses: [
            {
                country: 'Germany',
                city: 'Köln',
                street: 'Hauptstraße',
                houseNumber: '12',
            },
            {
                country: 'Germany',
                city: 'Köln',
                street: 'Bahnhofstraße',
                houseNumber: '25A',
            },
            {
                country: 'Germany',
                city: 'Berlin',
                street: 'Alexanderplatz',
                houseNumber: '5',
            },
            {
                country: 'Ukraine',
                city: 'Kyiv',
                street: 'Khreshchatyk',
                houseNumber: '10',
            },
        ],
    };
    const firma = new Firma(firmaData);
    // ========================================
    // ТЕСТ 01 — Створення фірми
    // ========================================
    console.group('ТЕСТ 01 — Створення фірми');
    console.log('Очікуваний результат: Digital Solutions');
    console.log('Фактичний результат:', firma.name);
    console.log('Очікуваний результат: екземпляр Firma — true');
    console.log('Фактичний результат:', firma instanceof Firma);
    console.groupEnd();
    // ========================================
    // ТЕСТ 02 — Кількість років існування
    // ========================================
    console.group('ТЕСТ 02 — Кількість років існування');
    console.log('Очікуваний результат: 10');
    console.log('Фактичний результат:', firma.getYearsOfExistence());
    console.groupEnd();
    // ========================================
    // ТЕСТ 03 — Перевірка віку за іншою датою заснування
    // ========================================
    console.group('ТЕСТ 03 — Перевірка віку за іншою датою заснування');
    const beforeAnniversary = new FoundationDate({
        year: currentMonth === 12 ? currentYear - 4 : currentYear - 5,
        month: currentMonth === 12 ? 1 : currentMonth + 1,
    });
    console.log('Очікуваний результат: 4');
    console.log('Фактичний результат:', beforeAnniversary.getYearsOfExistence());
    console.groupEnd();
    // ========================================
    // ТЕСТ 04 — Нещодавно заснована фірма
    // ========================================
    console.group('ТЕСТ 04 — Нещодавно заснована фірма');
    const newFirma = new Firma(Object.assign(Object.assign({}, firmaData), { foundationDate: {
            year: currentYear,
            month: currentMonth,
        } }));
    console.log('Очікуваний результат: 0');
    console.log('Фактичний результат:', newFirma.getYearsOfExistence());
    console.groupEnd();
    // ========================================
    // ТЕСТ 05 — Пошук філіалів за містом
    // ========================================
    console.group('ТЕСТ 05 — Пошук філіалів за містом');
    const koelnBranches = firma.getBranchesByCity('Köln');
    console.log('Очікуваний результат: 2 філії');
    console.log('Фактичний результат:', koelnBranches.length);
    console.log('Очікуваний результат: Hauptstraße, Bahnhofstraße');
    koelnBranches.forEach((branch) => {
        console.log(branch.toString());
    });
    console.groupEnd();
    // ========================================
    // ТЕСТ 06 — Пошук без урахування регістру
    // ========================================
    console.group('ТЕСТ 06 — Пошук без урахування регістру');
    console.log('Очікуваний результат: 2');
    console.log('Фактичний результат:', firma.getBranchesByCity('KÖLN').length);
    console.log('Очікуваний результат: 2');
    console.log('Фактичний результат:', firma.getBranchesByCity('köln').length);
    console.groupEnd();
    // ========================================
    // ТЕСТ 07 — Місто не знайдено
    // ========================================
    console.group('ТЕСТ 07 — Місто не знайдено');
    console.log('Очікуваний результат: []');
    console.log('Фактичний результат:', firma.getBranchesByCity('Paris'));
    console.groupEnd();
    // ========================================
    // ТЕСТ 08 — Послуги за бюджетом і терміном виконання
    // ========================================
    console.group('ТЕСТ 08 — Послуги за бюджетом і терміном виконання');
    const availableServices = firma.getAvailableServices(500, 5);
    console.log('Очікуваний результат: 3 послуги');
    console.log('Фактичний результат:', availableServices.length);
    console.log('Очікуваний результат: Consultation, Web Design, Logo Design');
    availableServices.forEach((service) => {
        console.log(service.toString());
    });
    console.groupEnd();
    // ========================================
    // ТЕСТ 09 — Граничні значення
    // ========================================
    console.group('ТЕСТ 09 — Граничні значення');
    const boundaryServices = firma.getAvailableServices(100, 1);
    console.log('Очікуваний результат: 1 послуга');
    console.log('Фактичний результат:', boundaryServices.length);
    console.log('Очікуваний результат: Consultation');
    console.log('Фактичний результат:', (_a = boundaryServices[0]) === null || _a === void 0 ? void 0 : _a.name);
    console.groupEnd();
    // ========================================
    // ТЕСТ 10 — Одночасне виконання обох умов
    // ========================================
    console.group('ТЕСТ 10 — Одночасне виконання обох умов');
    const limitedServices = firma.getAvailableServices(300, 5);
    console.log('Очікуваний результат: Consultation, Logo Design');
    console.log('Фактичний результат:', limitedServices.map((service) => service.name));
    console.groupEnd();
    // ========================================
    // ТЕСТ 11 — Відсутність відповідних послуг
    // ========================================
    console.group('ТЕСТ 11 — Відсутність відповідних послуг');
    console.log('Очікуваний результат: []');
    console.log('Фактичний результат:', firma.getAvailableServices(50, 1));
    console.groupEnd();
    // ========================================
    // ТЕСТ 12 — Перевірка типів повернених екземплярів
    // ========================================
    console.group('ТЕСТ 12 — Перевірка типів повернених екземплярів');
    console.log('Очікуваний результат: true');
    console.log('Фактичний результат:', firma.getBranchesByCity('Köln').every((branch) => branch instanceof FilialAddress));
    console.log('Очікуваний результат: true');
    console.log('Фактичний результат:', firma.getAvailableServices(500, 5).every((service) => service instanceof Service));
    console.groupEnd();
    // ========================================
    // ТЕСТ 13 — Незалежність копій філіалів
    // ========================================
    console.group('ТЕСТ 13 — Незалежність копій філіалів');
    const copiedBranches = firma.getBranchesByCity('Köln');
    copiedBranches[0].city = 'Paris';
    copiedBranches[0].street = 'Changed Street';
    console.log('Очікуваний результат: Köln');
    console.log('Фактичний результат:', firma.getBranchesByCity('Köln')[0].city);
    console.log('Очікуваний результат: Hauptstraße');
    console.log('Фактичний результат:', firma.getBranchesByCity('Köln')[0].street);
    console.groupEnd();
    // ========================================
    // ТЕСТ 14 — Незалежність копій послуг
    // ========================================
    console.group('ТЕСТ 14 — Незалежність копій послуг');
    const copiedServices = firma.getAvailableServices(500, 5);
    copiedServices[0].name = 'Changed Service';
    copiedServices[0].price = 9999;
    copiedServices[0].durationInDays = 100;
    const originalService = firma.getAvailableServices(500, 5)[0];
    console.log('Очікуваний результат: Consultation');
    console.log('Фактичний результат:', originalService.name);
    console.log('Очікуваний результат: 100');
    console.log('Фактичний результат:', originalService.price);
    console.log('Очікуваний результат: 1');
    console.log('Фактичний результат:', originalService.durationInDays);
    console.groupEnd();
    // ========================================
    // ТЕСТ 15 — Незалежність повернених масивів
    // ========================================
    console.group('ТЕСТ 15 — Незалежність повернених масивів');
    const branchesArray = firma.getBranchesByCity('Köln');
    const servicesArray = firma.getAvailableServices(500, 5);
    branchesArray.length = 0;
    servicesArray.length = 0;
    console.log('Очікуваний результат: 2 філії');
    console.log('Фактичний результат:', firma.getBranchesByCity('Köln').length);
    console.log('Очікуваний результат: 3 послуги');
    console.log('Фактичний результат:', firma.getAvailableServices(500, 5).length);
    console.groupEnd();
    // ========================================
    // ТЕСТ 16 — Незалежність від початкових даних
    // ========================================
    console.group('ТЕСТ 16 — Незалежність від початкових даних');
    firmaData.name = 'Changed Firma';
    firmaData.foundationDate.year = currentYear;
    firmaData.services[0].name = 'Changed Consultation';
    firmaData.services[0].price = 9999;
    firmaData.filialAddresses[0].city = 'Paris';
    console.log('Очікуваний результат: Digital Solutions');
    console.log('Фактичний результат:', firma.name);
    console.log('Очікуваний результат: 10');
    console.log('Фактичний результат:', firma.getYearsOfExistence());
    console.log('Очікуваний результат: Consultation');
    console.log('Фактичний результат:', firma.getAvailableServices(500, 5)[0].name);
    console.log('Очікуваний результат: 100');
    console.log('Фактичний результат:', firma.getAvailableServices(500, 5)[0].price);
    console.log('Очікуваний результат: 2 філії в Köln');
    console.log('Фактичний результат:', firma.getBranchesByCity('Köln').length);
    console.groupEnd();
    // ========================================
    // ТЕСТ 17 — Некоректна дата заснування
    // ========================================
    console.group('ТЕСТ 17 — Некоректна дата заснування');
    const invalidDates = [
        { year: 2020, month: 0 },
        { year: 2020, month: 13 },
        { year: 2020, month: 1.5 },
        { year: 1799, month: 1 },
        { year: 2020.5, month: 1 },
        { year: currentYear + 1, month: 1 },
    ];
    invalidDates.forEach((date) => {
        try {
            new FoundationDate(date);
            console.error('ТЕСТ НЕ ПРОЙДЕНО: очікувалася помилка', date);
        }
        catch (error) {
            console.log('Очікувана помилка:', error);
        }
    });
    console.groupEnd();
    // ========================================
    // ТЕСТ 18 — Некоректна вартість послуги
    // ========================================
    console.group('ТЕСТ 18 — Некоректна вартість послуги');
    try {
        new Service({
            name: 'Invalid Service',
            price: -100,
            durationInDays: 5,
        });
        console.error('ТЕСТ НЕ ПРОЙДЕНО: очікувалася помилка');
    }
    catch (error) {
        console.log('Очікувана помилка:', error);
    }
    const freeService = new Service({
        name: 'Free Consultation',
        price: 0,
        durationInDays: 1,
    });
    console.log('Очікуваний результат: 0');
    console.log('Фактичний результат:', freeService.price);
    console.groupEnd();
    // ========================================
    // ТЕСТ 19 — Некоректний термін виконання
    // ========================================
    console.group('ТЕСТ 19 — Некоректний термін виконання');
    const invalidDurations = [-1, 0, 2.5];
    invalidDurations.forEach((duration) => {
        try {
            new Service({
                name: 'Invalid Service',
                price: 100,
                durationInDays: duration,
            });
            console.error('ТЕСТ НЕ ПРОЙДЕНО: очікувалася помилка');
        }
        catch (error) {
            console.log('Очікувана помилка:', error);
        }
    });
    console.groupEnd();
    // ========================================
    // ТЕСТ 20 — Порожні масиви послуг і філіалів
    // ========================================
    console.group('ТЕСТ 20 — Порожні масиви послуг і філіалів');
    const emptyFirma = new Firma({
        name: 'Empty Firma',
        foundationDate: {
            year: currentYear,
            month: currentMonth,
        },
        services: [],
        filialAddresses: [],
    });
    console.log('Очікуваний результат: 0 років');
    console.log('Фактичний результат:', emptyFirma.getYearsOfExistence());
    console.log('Очікуваний результат: []');
    console.log('Фактичний результат:', emptyFirma.getBranchesByCity('Köln'));
    console.log('Очікуваний результат: []');
    console.log('Фактичний результат:', emptyFirma.getAvailableServices(1000, 10));
    console.groupEnd();
    console.log('========== ТЕСТУВАННЯ ЗАВЕРШЕНО ==========');
}
