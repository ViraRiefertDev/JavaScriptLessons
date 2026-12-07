// Створити об’єкт «Тир». У масиві зберігаються 1, якщо у цьому квадраті є заєць і 0 в іншому випадку.

//* Поля(властивості)
// Масив, у якому зберігається поле з зайцями
//* Методи (дії)
// Метод пострілу (задається позиція пострілу)
// Виведення ігрового поля

if (confirm('Почати тестування?')) {
  type Cell = 0 | 1

  type ShootingRange = {
    field: Cell[]
    shoot: (position: number) => void
    toString: () => string
  }

  const shootingRange: ShootingRange = {
    field: [0, 1, 0, 1, 1, 1, 0, 0, 0],
    shoot(position: number): void {
      if (this.field[position - 1] === 1) {
        this.field[position - 1] = 0
        alert('Попали')
      } else alert('Не попали')
    },
    toString() {
      let resultHTML = '<table style="border-collapse: collapse"><tr>'

      resultHTML += this.field
        .map(
          (el) =>
            `<td style="border: 1px solid black; width: 40px; height: 40px; text-align: center">${el}</td>`,
        )
        .join('')
      resultHTML += '</tr></table>'
      return resultHTML
    },
  }
  shootingRange.shoot(2)
  shootingRange.shoot(1)
  document.write(`${shootingRange}`)
}
