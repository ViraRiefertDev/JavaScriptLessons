// Створити об’єкт «Авто».
//* Поля(властивості)
// Марка
// Розмір бака
// Кількість наявних літрів
// Кількість місць
// Кількість пасажирів
//* Методи (дії)
// Заправка на вказану кількість літрів
// Виведення кількості пасажирів
// Додавання пасажирів
// Висадка пасажирів

if (confirm('Почати тестування?')) {
  type Car = {
    brand: string
    tankCapacity: number
    fuelAmount: number
    seatCount: number
    passengerCount: number

    refuel: (liters: number) => void
    displayPassengerCount: () => void
    addPassengers: (count: number) => void
    removePassengers: (count: number) => void
  }

  const car: Car = {
    brand: 'BMW',
    tankCapacity: 50,
    fuelAmount: 20,
    seatCount: 4,
    passengerCount: 2,

    refuel(liters: number) {
      if (liters <= 0) throw new Error('Кількість літрів повинна бути додатнім числом')
      this.fuelAmount = Math.min(this.fuelAmount + liters, this.tankCapacity)
    },
    displayPassengerCount() {
      document.write(`Кількість пасажирів: ${this.passengerCount}<br>`)
    },
    addPassengers(count: number) {
      if (count <= 0) throw new Error(`Кількість пасажирів повинна бути додатнім числом`)
      if (this.seatCount - this.passengerCount < count)
        throw new Error(
          `Вільних місць: ${this.seatCount - this.passengerCount}. Неможливо посадити ще ${count} пасажирів`,
        )
      this.passengerCount += count
    },
    removePassengers(count: number) {
      if (count <= 0) throw new Error(`Кількість пасажирів повинна бути додатнім числом`)
      this.passengerCount = Math.max(this.passengerCount - count, 0)
    },
  }
  car.refuel(10)
  car.refuel(50)
  console.log(car.fuelAmount)
  car.addPassengers(2)
  car.displayPassengerCount()
  car.removePassengers(3)
  car.displayPassengerCount()
}
