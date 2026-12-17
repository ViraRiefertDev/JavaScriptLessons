// Гараж-майстерня.
// - Власник гаража
// - Адреса
//     - місто
//     - вулиця
//     - номер
// - масив автомобілів (марка, номер, тип поломки, телефон власника)

if (confirm('Почати тестування?')) {
  class Address {
    constructor(
      public city: string,
      public street: string,
      public houseNumber: string,
    ) {}
    toString(): string {
      return `Наша адреса: місто ${this.city}, вулиця ${this.street}, номер будинку ${this.houseNumber} `
    }
  }
  class Auto {
    constructor(
      public brand: string,
      protected licensePlate: string,
      public faultType: string,
      private ownersPhoneNumber: string,
    ) {}
    toString(): string {
      return `Інфо про авто: марка ${this.brand}, номер ${this.licensePlate}, тип поломки: ${this.faultType}, телефон власника ${this.ownersPhoneNumber}`
    }
    get registrationNumber() {
      return this.licensePlate
    }
    get ownerPhoneNumber() {
      return this.ownersPhoneNumber
    }
  }
  class GarageWorkshop {
    public address: Address
    private autos: Auto[]
    constructor(
      public owner: string,
      city: string,
      street: string,
      houseNumber: string,
      autos: Auto[] = [],
    ) {
      this.address = new Address(city, street, houseNumber)
      this.autos = [...autos]
    }
    toString(): string {
      return `${this.address}. Кількість авто на ремонті: ${this.autos.length}`
    }
  }

  const autos: Auto[] = [
    new Auto('BMW', 'BM-AB 123', 'Проблема з двигуном', '+49 000 000001'),
    new Auto('Audi', 'K-CD 456', 'Несправність гальм', '+49 000 000002'),
    new Auto('Volkswagen', 'DN-EF 789', 'Пошкодження коробки передач', '+49 000 000003'),
  ]
  const workShop = new GarageWorkshop('Rifert', 'Köln', 'MichaelStrasse', '5a', autos)
  document.write(workShop.toString())
}
