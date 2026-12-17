// Створити службове авто (водій, марка, номер).
// Створити клас таким чином, щоб можна було створити тільки один екземпляр цього класу.

if (confirm('Почати тестування?')) {
  class CompanyCar {
    private static companyCarRef: CompanyCar | undefined
    public driver: string = ''
    public brand: string = ''
    public licensePlate: string = ''
    constructor(driver: string, brand: string, licensePlate: string) {
      if (CompanyCar.companyCarRef) {
        return CompanyCar.companyCarRef
      }
      this.driver = driver
      this.brand = brand
      this.licensePlate = licensePlate
      CompanyCar.companyCarRef = this
    }
    toString(): string {
      return `Дані службового авто: Водій - ${this.driver}, марка - ${this.brand}, номер - ${this.licensePlate}`
    }
  }
  const car1 = new CompanyCar('Vira', 'BMW', 'RR2353')
  const car2 = new CompanyCar('Artemij', 'Mercedes', 'WE42442')
  document.write(`
    <p>Авто 1: ${car1}</p>
    <p>Авто 2: ${car2}</p>
    <p>Чи це один і той самий об'єкт? ${car1 === car2}</p>
    `)
}
