// Дано два об’єкта. Обидва містять масив цілих чисел.
// При цьому у одному з них є функція знаходження суми, а у іншому – функція для знаходження добутку тих,
// які знаходяться між заданими мінімальним і максимальних значенням.
// Використати обидва методи стосовно обидвох об’єктів (використати call, apply)

if (confirm('Почати тестування?')) {
  const obj1 = {
    numArr: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    getSumInRange(minValue: number, maxValue: number):number {
      return this.numArr.reduce(
        (prevSum, number) => (number > minValue && number < maxValue ? prevSum + number : prevSum),
        0,
      )
    },
  }
  const obj2 = {
    numArr: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    getProductInRange(minValue: number, maxValue: number):number {
      return this.numArr.reduce(
        (prevProduct, number) =>
          number > minValue && number < maxValue ? prevProduct * number : prevProduct,
        1,
      )
    },
  }
  const sumObj1 = obj1.getSumInRange(5, 10)
  const productObj2 = obj2.getProductInRange(11, 15)

  const sumObj2Call = obj1.getSumInRange.call(obj2, 12, 15)
  const productObj1Call = obj2.getProductInRange.call(obj1, 2, 5)

  const sumObj2Apply = obj1.getSumInRange.apply(obj2, [12, 15])
  const productObj1Apply = obj2.getProductInRange.apply(obj1, [2, 5])

  document.write(`
  <h2>Результати обчислень</h2>
  Сума елементів obj1 (5, 10): ${sumObj1}<br>
  Добуток елементів obj2 (11, 15): ${productObj2}<br>
  <h3>Використання call()</h3>
  Сума елементів obj2 (12, 15): ${sumObj2Call}<br>
  Добуток елементів obj1 (2, 5): ${productObj1Call}<br>
  <h3>Використання apply()</h3>
  Сума елементів obj2 (12, 15): ${sumObj2Apply}<br>
  Добуток елементів obj1 (2, 5): ${productObj1Apply}<br>

`)
}
