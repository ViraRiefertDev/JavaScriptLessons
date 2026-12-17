"use strict";
// Склад. База товарів, які зберігаються на складі:
// назва товару, одиниця виміру, кількість, фірма виробник (назва, реєстраційний номер).
// Організувати реєстрацію/відвантаження товарів, фільтрація за назвою товару, фільтрація за назвою фірми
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
var _a, _b;
var _Product_quantity;
if (confirm('Почати тестування?')) {
    class Manufacturer {
        constructor(name, registrationNumber) {
            this.name = name;
            this.registrationNumber = registrationNumber;
        }
        toString() {
            return `Назва фірми:${this.name} реєстраційний номер:${this.registrationNumber}`;
        }
        get registNum() {
            return this.registrationNumber;
        }
    }
    let Measure;
    (function (Measure) {
        Measure["LITER"] = "liter";
        Measure["KG"] = "kg";
        Measure["PIECES"] = "pieces";
    })(Measure || (Measure = {}));
    class Product {
        constructor(productName, measure, quantity, manufacturer) {
            this.productName = productName;
            this.measure = measure;
            this.manufacturer = manufacturer;
            _Product_quantity.set(this, 0);
            this.quantity = quantity;
        }
        set quantity(newQuantity) {
            if (newQuantity < 0)
                throw new Error(`Кількість товару не може бути від'ємною`);
            if (this.measure === Measure.PIECES && !Number.isInteger(newQuantity))
                throw new Error(`Кількість штук товару повинна бути цілим числом`);
            __classPrivateFieldSet(this, _Product_quantity, newQuantity, "f");
        }
        get quantity() {
            return __classPrivateFieldGet(this, _Product_quantity, "f");
        }
        get manufact() {
            return this.manufacturer;
        }
        get measureValue() {
            return this.measure;
        }
    }
    _Product_quantity = new WeakMap();
    class Warehouse {
        static cloneProduct(product) {
            return new Product(product.productName, product.measureValue, product.quantity, product.manufact);
        }
        findProduct({ productName, measure, manufacturerRegistrationNumber, }) {
            return this.products.find((product) => product.productName === productName &&
                product.measureValue === measure &&
                product.manufact.registNum === manufacturerRegistrationNumber);
        }
        constructor(products = []) {
            this.products = [];
            products.forEach((product) => this.receiveProduct(product));
        }
        receiveProduct(productToAdd) {
            const productIdent = {
                productName: productToAdd.productName,
                measure: productToAdd.measureValue,
                manufacturerRegistrationNumber: productToAdd.manufact.registNum,
            };
            const availableProduct = this.findProduct(productIdent);
            if (availableProduct)
                availableProduct.quantity += productToAdd.quantity;
            else {
                this.products.push(Warehouse.cloneProduct(productToAdd));
            }
        }
        shipProduct(productIdent, productQuantity) {
            const product = this.findProduct(productIdent);
            if (productQuantity <= 0)
                throw new Error(`Кількість товару повинна бути додатнім числом!`);
            if (!product)
                throw new Error(`Продукта на складі немає`);
            if (product.quantity < productQuantity)
                throw new Error(`На складі є тільки ${product.quantity} ${product.measureValue}. продукта ${product.productName}`);
            product.quantity = product.quantity - productQuantity;
        }
        filterByName(productName) {
            return this.products
                .filter((product) => product.productName === productName)
                .map((product) => Warehouse.cloneProduct(product));
        }
        filterByManufacturerName(manufactureName) {
            return this.products
                .filter((product) => product.manufact.name === manufactureName)
                .map((product) => Warehouse.cloneProduct(product));
        }
    }
    // ==================================================
    // ТЕСТУВАННЯ КЛАСІВ Manufacturer, Product та Warehouse
    // ==================================================
    // Створення виробників
    const manufacturer1 = new Manufacturer('Müller', 1001);
    const manufacturer2 = new Manufacturer('Ehrmann', 1002);
    const manufacturer3 = new Manufacturer('Milka', 1003);
    // Створення товарів
    const milk = new Product('Milk', Measure.LITER, 100, manufacturer1);
    const yogurt = new Product('Yogurt', Measure.PIECES, 50, manufacturer2);
    const chocolate = new Product('Chocolate', Measure.KG, 20, manufacturer3);
    // Початковий масив товарів
    const initialProducts = [milk, yogurt, chocolate];
    // Створення складу
    const warehouse = new Warehouse(initialProducts);
    // Ідентифікатори товарів
    const milkIdent = {
        productName: 'Milk',
        measure: Measure.LITER,
        manufacturerRegistrationNumber: 1001,
    };
    const yogurtIdent = {
        productName: 'Yogurt',
        measure: Measure.PIECES,
        manufacturerRegistrationNumber: 1002,
    };
    const chocolateIdent = {
        productName: 'Chocolate',
        measure: Measure.KG,
        manufacturerRegistrationNumber: 1003,
    };
    // Тест 01. Створення виробника
    console.group('Тест 01. Створення виробника');
    console.log('Дані виробника:', manufacturer1.toString());
    console.log('Очікувана назва: Müller');
    console.log('Фактична назва:', manufacturer1.name);
    console.log('Очікуваний реєстраційний номер: 1001');
    console.log('Фактичний реєстраційний номер:', manufacturer1.registNum);
    console.groupEnd();
    // Тест 02. Створення товару
    console.group('Тест 02. Створення товару');
    console.log('Назва товару:', milk.productName);
    console.log('Одиниця вимірювання:', milk.measureValue);
    console.log('Кількість товару:', milk.quantity);
    console.log('Виробник:', milk.manufact.name);
    console.log('Очікуваний результат: Milk, liter, 100, Müller');
    console.groupEnd();
    // Тест 03. Створення складу з початковими товарами
    console.group('Тест 03. Створення складу');
    console.log('Молоко:', warehouse.filterByName('Milk'));
    console.log('Йогурт:', warehouse.filterByName('Yogurt'));
    console.log('Шоколад:', warehouse.filterByName('Chocolate'));
    console.log('Очікуваний результат: усі три товари присутні на складі');
    console.groupEnd();
    // Тест 04. Реєстрація нового товару
    console.group('Тест 04. Реєстрація нового товару');
    warehouse.receiveProduct(new Product('Butter', Measure.KG, 30, manufacturer1));
    console.log('Очікувана кількість: 30');
    console.log('Фактична кількість:', warehouse.filterByName('Butter')[0].quantity);
    console.groupEnd();
    // Тест 05. Повторне надходження наявного товару
    console.group('Тест 05. Повторне надходження товару');
    warehouse.receiveProduct(new Product('Milk', Measure.LITER, 50, manufacturer1));
    const milkAfterReceiving = warehouse.filterByName('Milk');
    console.log('Очікувана кількість записів: 1');
    console.log('Фактична кількість записів:', milkAfterReceiving.length);
    console.log('Очікувана кількість товару: 150');
    console.log('Фактична кількість товару:', milkAfterReceiving[0].quantity);
    console.groupEnd();
    // Тест 06. Відвантаження товару
    console.group('Тест 06. Відвантаження товару');
    warehouse.shipProduct(milkIdent, 40);
    console.log('Очікуваний залишок: 110');
    console.log('Фактичний залишок:', warehouse.filterByName('Milk')[0].quantity);
    console.groupEnd();
    // Тест 07. Відвантаження всієї кількості товару
    console.group('Тест 07. Повне відвантаження товару');
    warehouse.shipProduct(yogurtIdent, 50);
    console.log('Очікуваний залишок: 0');
    console.log('Фактичний залишок:', warehouse.filterByName('Yogurt')[0].quantity);
    console.log('Запис про товар залишається на складі');
    console.groupEnd();
    // Тест 08. Повторне надходження товару з нульовим залишком
    console.group('Тест 08. Поповнення товару з нульовим залишком');
    warehouse.receiveProduct(new Product('Yogurt', Measure.PIECES, 25, manufacturer2));
    console.log('Очікувана кількість записів: 1');
    console.log('Фактична кількість записів:', warehouse.filterByName('Yogurt').length);
    console.log('Очікувана кількість товару: 25');
    console.log('Фактична кількість товару:', warehouse.filterByName('Yogurt')[0].quantity);
    console.groupEnd();
    // Тест 09. Однакові назви товарів різних виробників
    console.group('Тест 09. Товари різних виробників');
    warehouse.receiveProduct(new Product('Milk', Measure.LITER, 60, manufacturer2));
    const milkByDifferentManufacturers = warehouse.filterByName('Milk');
    console.log('Очікувана кількість записів: 2');
    console.log('Фактична кількість записів:', milkByDifferentManufacturers.length);
    milkByDifferentManufacturers.forEach((product) => {
        console.log(`Виробник: ${product.manufact.name}, кількість: ${product.quantity}`);
    });
    console.log('Очікуваний результат: Müller — 110, Ehrmann — 60');
    console.groupEnd();
    // Тест 10. Однакові товари з різними одиницями вимірювання
    console.group('Тест 10. Різні одиниці вимірювання');
    warehouse.receiveProduct(new Product('Milk', Measure.KG, 15, manufacturer1));
    const milkByDifferentMeasures = warehouse.filterByName('Milk');
    console.log('Очікувана кількість записів: 3');
    console.log('Фактична кількість записів:', milkByDifferentMeasures.length);
    milkByDifferentMeasures.forEach((product) => {
        console.log(`Виробник: ${product.manufact.name}, кількість: ${product.quantity} ${product.measureValue}`);
    });
    console.groupEnd();
    // Тест 11. Відвантаження конкретного товару
    console.group('Тест 11. Точна ідентифікація товару');
    warehouse.shipProduct({
        productName: 'Milk',
        measure: Measure.LITER,
        manufacturerRegistrationNumber: 1002,
    }, 20);
    warehouse.filterByName('Milk').forEach((product) => {
        console.log(`Виробник: ${product.manufact.name}, залишок: ${product.quantity} ${product.measureValue}`);
    });
    console.log('Очікуваний результат:');
    console.log('Müller — 110 літрів');
    console.log('Ehrmann — 40 літрів');
    console.log('Müller — 15 кілограмів');
    console.groupEnd();
    // Тест 12. Фільтрація за назвою товару
    console.group('Тест 12. Фільтрація за назвою товару');
    const filteredMilk = warehouse.filterByName('Milk');
    console.log('Очікувана кількість знайдених товарів: 3');
    console.log('Фактична кількість знайдених товарів:', filteredMilk.length);
    console.log('Знайдені товари:', filteredMilk);
    console.groupEnd();
    // Тест 13. Фільтрація за назвою виробника
    console.group('Тест 13. Фільтрація за назвою виробника');
    const filteredByManufacturer = warehouse.filterByManufacturerName('Müller');
    console.log('Очікувана кількість знайдених товарів: 3');
    console.log('Фактична кількість знайдених товарів:', filteredByManufacturer.length);
    filteredByManufacturer.forEach((product) => {
        console.log(`Товар: ${product.productName}, кількість: ${product.quantity} ${product.measureValue}`);
    });
    console.groupEnd();
    // Тест 14. Фільтрація за відсутньою назвою
    console.group('Тест 14. Пошук відсутніх товарів та виробників');
    console.log('Очікуваний результат пошуку товару: порожній масив');
    console.log('Фактичний результат:', warehouse.filterByName('Coffee'));
    console.log('Очікуваний результат пошуку виробника: порожній масив');
    console.log('Фактичний результат:', warehouse.filterByManufacturerName('Nestlé'));
    console.groupEnd();
    // Тест 15. Відвантаження відсутнього товару
    console.group('Тест 15. Відвантаження відсутнього товару');
    try {
        warehouse.shipProduct({
            productName: 'Coffee',
            measure: Measure.KG,
            manufacturerRegistrationNumber: 1001,
        }, 10);
        console.error('Тест не пройдено: очікувалася помилка');
    }
    catch (error) {
        console.log('Тест пройдено: отримано очікувану помилку');
        console.log(error instanceof Error ? error.message : error);
    }
    console.groupEnd();
    // Тест 16. Недостатня кількість товару
    console.group('Тест 16. Недостатня кількість товару');
    try {
        warehouse.shipProduct(milkIdent, 200);
        console.error('Тест не пройдено: очікувалася помилка');
    }
    catch (error) {
        console.log('Тест пройдено: отримано очікувану помилку');
        console.log(error instanceof Error ? error.message : error);
    }
    console.log('Очікуваний залишок після помилки: 110');
    console.log('Фактичний залишок:', (_a = warehouse
        .filterByName('Milk')
        .find((product) => product.manufact.registNum === 1001 && product.measureValue === Measure.LITER)) === null || _a === void 0 ? void 0 : _a.quantity);
    console.groupEnd();
    // Тест 17. Відвантаження від’ємної та нульової кількості
    console.group('Тест 17. Некоректна кількість для відвантаження');
    const invalidShipmentQuantities = [-10, 0];
    invalidShipmentQuantities.forEach((quantity) => {
        try {
            warehouse.shipProduct(chocolateIdent, quantity);
            console.error(`Тест не пройдено для кількості ${quantity}`);
        }
        catch (error) {
            console.log(`Тест пройдено для кількості ${quantity}`);
            console.log(error instanceof Error ? error.message : error);
        }
    });
    console.log('Очікуваний залишок: 20');
    console.log('Фактичний залишок:', warehouse.filterByName('Chocolate')[0].quantity);
    console.groupEnd();
    // Тест 18. Створення товару з від’ємною кількістю
    console.group('Тест 18. Від’ємна кількість товару');
    try {
        new Product('Cheese', Measure.KG, -10, manufacturer1);
        console.error('Тест не пройдено: очікувалася помилка');
    }
    catch (error) {
        console.log('Тест пройдено: отримано очікувану помилку');
        console.log(error instanceof Error ? error.message : error);
    }
    console.groupEnd();
    // Тест 19. Перевірка дробових значень
    console.group('Тест 19. Дробова кількість товару');
    try {
        new Product('Yogurt', Measure.PIECES, 2.5, manufacturer2);
        console.error('Тест не пройдено: дробова кількість штук дозволена');
    }
    catch (error) {
        console.log('Тест пройдено: дробова кількість штук заборонена');
        console.log(error instanceof Error ? error.message : error);
    }
    const fractionalProduct = new Product('Cheese', Measure.KG, 2.5, manufacturer1);
    const fractionalLiquid = new Product('Juice', Measure.LITER, 1.5, manufacturer2);
    console.log('Очікувана кількість сиру: 2.5 кг');
    console.log('Фактична кількість:', fractionalProduct.quantity);
    console.log('Очікувана кількість соку: 1.5 л');
    console.log('Фактична кількість:', fractionalLiquid.quantity);
    console.groupEnd();
    // Тест 20. Відвантаження дробової кількості штук
    console.group('Тест 20. Відвантаження дробової кількості штук');
    try {
        warehouse.shipProduct(yogurtIdent, 1.5);
        console.error('Тест не пройдено: очікувалася помилка');
    }
    catch (error) {
        console.log('Тест пройдено: отримано очікувану помилку');
        console.log(error instanceof Error ? error.message : error);
    }
    console.log('Очікуваний залишок після помилки: 25');
    console.log('Фактичний залишок:', warehouse.filterByName('Yogurt')[0].quantity);
    console.groupEnd();
    // Тест 21. Незалежність від початкового масиву та товарів
    console.group('Тест 21. Інкапсуляція початкових даних');
    // Змінюємо початковий об’єкт товару
    chocolate.quantity = 999;
    chocolate.productName = 'Changed Chocolate';
    // Видаляємо всі елементи початкового масиву
    initialProducts.length = 0;
    console.log('Очікувана довжина початкового масиву: 0');
    console.log('Фактична довжина:', initialProducts.length);
    console.log('Очікувана кількість шоколаду на складі: 20');
    console.log('Фактична кількість:', warehouse.filterByName('Chocolate')[0].quantity);
    console.log('Очікувана кількість товарів зі зміненою назвою: 0');
    console.log('Фактична кількість:', warehouse.filterByName('Changed Chocolate').length);
    // Перевіряємо незалежність від товару, переданого після створення складу
    const tea = new Product('Tea', Measure.KG, 8, manufacturer1);
    warehouse.receiveProduct(tea);
    tea.quantity = 100;
    tea.productName = 'Changed Tea';
    console.log('Очікувана кількість чаю на складі: 8');
    console.log('Фактична кількість:', warehouse.filterByName('Tea')[0].quantity);
    console.log('Очікувана кількість товарів зі зміненою назвою: 0');
    console.log('Фактична кількість:', warehouse.filterByName('Changed Tea').length);
    console.groupEnd();
    // Тест 22. Незалежність результатів фільтрації
    console.group('Тест 22. Інкапсуляція результатів фільтрації');
    const filteredChocolate = warehouse.filterByName('Chocolate');
    console.log('Чи є знайдений товар екземпляром класу Product:', filteredChocolate[0] instanceof Product);
    // Змінюємо отриману копію товару
    filteredChocolate[0].quantity = 500;
    filteredChocolate[0].productName = 'Changed Product';
    // Видаляємо всі елементи отриманого масиву
    filteredChocolate.length = 0;
    console.log('Очікувана кількість шоколаду на складі: 20');
    console.log('Фактична кількість:', warehouse.filterByName('Chocolate')[0].quantity);
    console.log('Очікувана кількість товарів зі зміненою назвою: 0');
    console.log('Фактична кількість:', warehouse.filterByName('Changed Product').length);
    // Перевіряємо також результат фільтрації за виробником
    const manufacturerProducts = warehouse.filterByManufacturerName('Milka');
    manufacturerProducts[0].quantity = 700;
    manufacturerProducts.length = 0;
    console.log('Очікувана кількість шоколаду на складі: 20');
    console.log('Фактична кількість:', warehouse.filterByName('Chocolate')[0].quantity);
    console.groupEnd();
    // Тест 23. Перевірка агрегації виробника
    console.group('Тест 23. Агрегація виробника');
    const warehouseChocolate = warehouse.filterByName('Chocolate')[0];
    console.log('Очікуваний результат порівняння посилань: true');
    console.log('Фактичний результат:', warehouseChocolate.manufact === manufacturer3);
    // Змінюємо назву виробника
    manufacturer3.name = 'Milka International';
    console.log('Очікувана нова назва виробника: Milka International');
    console.log('Фактична назва:', warehouse.filterByName('Chocolate')[0].manufact.name);
    console.log('Очікувана кількість товарів за старою назвою виробника: 0');
    console.log('Фактична кількість:', warehouse.filterByManufacturerName('Milka').length);
    console.log('Очікувана кількість товарів за новою назвою виробника: 1');
    console.log('Фактична кількість:', warehouse.filterByManufacturerName('Milka International').length);
    // Відновлюємо початкову назву виробника
    manufacturer3.name = 'Milka';
    console.groupEnd();
    // Тест 24. Об’єднання однакових товарів у конструкторі
    console.group('Тест 24. Повторювані товари у конструкторі');
    const warehouseWithDuplicates = new Warehouse([
        new Product('Milk', Measure.LITER, 100, manufacturer1),
        new Product('Milk', Measure.LITER, 50, manufacturer1),
        new Product('Milk', Measure.LITER, 25, manufacturer1),
    ]);
    const mergedProducts = warehouseWithDuplicates.filterByName('Milk');
    console.log('Очікувана кількість записів: 1');
    console.log('Фактична кількість записів:', mergedProducts.length);
    console.log('Очікувана загальна кількість: 175');
    console.log('Фактична загальна кількість:', mergedProducts[0].quantity);
    warehouseWithDuplicates.shipProduct(milkIdent, 120);
    console.log('Очікуваний залишок після відвантаження: 55');
    console.log('Фактичний залишок:', warehouseWithDuplicates.filterByName('Milk')[0].quantity);
    console.groupEnd();
    // Тест 25. Порожній склад та незалежність екземплярів
    console.group('Тест 25. Незалежність екземплярів складу');
    const emptyWarehouse = new Warehouse();
    console.log('Очікувана кількість товарів на порожньому складі: 0');
    console.log('Фактична кількість:', emptyWarehouse.filterByName('Milk').length);
    emptyWarehouse.receiveProduct(new Product('Milk', Measure.LITER, 500, manufacturer1));
    console.log('Очікувана кількість молока на новому складі: 500');
    console.log('Фактична кількість:', emptyWarehouse.filterByName('Milk')[0].quantity);
    console.log('Очікувана кількість молока на попередньому складі: 110');
    console.log('Фактична кількість:', (_b = warehouse
        .filterByName('Milk')
        .find((product) => product.manufact.registNum === 1001 && product.measureValue === Measure.LITER)) === null || _b === void 0 ? void 0 : _b.quantity);
    console.groupEnd();
    // Завершення тестування
    console.log('========================================');
    console.log('Тестування класів завершено!');
    console.log('Кількість тестових сценаріїв: 25');
    console.log('Порівняйте фактичні результати з очікуваними.');
    console.log('========================================');
}
