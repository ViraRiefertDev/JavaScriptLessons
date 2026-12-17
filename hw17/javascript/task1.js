"use strict";
// Гараж-майстерня.
// - Власник гаража
// - Адреса
//     - місто
//     - вулиця
//     - номер
// - масив автомобілів (марка, номер, тип поломки, телефон власника)
if (confirm('Почати тестування?')) {
    class Address {
        constructor(city, street, houseNumber) {
            this.city = city;
            this.street = street;
            this.houseNumber = houseNumber;
        }
        toString() {
            return `Наша адреса: місто ${this.city}, вулиця ${this.street}, номер будинку ${this.houseNumber} `;
        }
    }
    class Auto {
        constructor(brand, licensePlate, faultType, ownersPhoneNumber) {
            this.brand = brand;
            this.licensePlate = licensePlate;
            this.faultType = faultType;
            this.ownersPhoneNumber = ownersPhoneNumber;
        }
        toString() {
            return `Інфо про авто: марка ${this.brand}, номер ${this.licensePlate}, тип поломки: ${this.faultType}, телефон власника ${this.ownersPhoneNumber}`;
        }
        get registrationNumber() {
            return this.licensePlate;
        }
        get ownerPhoneNumber() {
            return this.ownersPhoneNumber;
        }
    }
    class GarageWorkshop {
        constructor(owner, city, street, houseNumber, autos = []) {
            this.owner = owner;
            this.address = new Address(city, street, houseNumber);
            this.autos = [...autos];
        }
        toString() {
            return `${this.address}. Кількість авто на ремонті: ${this.autos.length}`;
        }
    }
    const autos = [
        new Auto('BMW', 'BM-AB 123', 'Проблема з двигуном', '+49 000 000001'),
        new Auto('Audi', 'K-CD 456', 'Несправність гальм', '+49 000 000002'),
        new Auto('Volkswagen', 'DN-EF 789', 'Пошкодження коробки передач', '+49 000 000003'),
    ];
    const workShop = new GarageWorkshop('Rifert', 'Köln', 'MichaelStrasse', '5a', autos);
    document.write(workShop.toString());
}
