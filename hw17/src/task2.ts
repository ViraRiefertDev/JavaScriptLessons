// Створити клас, що дозволяє виконувати такі операції над масивами:
// знаходження кількості додатних,
// кількості від’ємних,
// кількість входжень деякого числа (статичні методи)

if (confirm('Почати тестування?')) {
  // Варіант 1
  // class ArrayUtils {
  //   static getCountOfPositiveNumbers(numbers: number[]): number {
  //     return numbers.reduce((count, number) => (number > 0 ? count + 1 : count), 0)
  //   }
  //   static getCountOfNegativeNumbers(numbers: number[]): number {
  //     return numbers.reduce((count, number) => (number < 0 ? count + 1 : count), 0)
  //   }
  //   static getCountOfNumber(numbers: number[], numberToFind: number): number {
  //     return numbers.reduce(
  //       (countOfNumber, number) => (number === numberToFind ? countOfNumber + 1 : countOfNumber),
  //       0,
  //     )
  //   }
  // }

  // Варіант 2
  class ArrayUtils {
    private static isPositive(number: number): boolean {
      return number > 0
    }
    private static isNegative(number: number): boolean {
      return number < 0
    }
    private static isEqual(number: number, numberToCheck: number): boolean {
      return number === numberToCheck
    }
    private static countByCondition(
      numbers: number[],
      predicate: (number: number) => boolean,
    ): number {
      return numbers.reduce((count, number) => (predicate(number) ? count + 1 : count), 0)
    }
    static getCountOfPositiveNumbers(numbers: number[]): number {
      return this.countByCondition(numbers, this.isPositive)
    }
    static getCountOfNegativeNumbers(numbers: number[]): number {
      return this.countByCondition(numbers, this.isNegative)
    }
    static getCountOfNumber(numbers: number[], numberToFind: number): number {
      return this.countByCondition(numbers, (number) => this.isEqual(number, numberToFind))
    }
  }
  const numbers = [5, -3, 0, 7, -1, 5, 0, -8, 12, -3, 5, 2, -6, 0, 9, -3, 5, -10, 4, 0]
  const countOfPositiveNumbers = ArrayUtils.getCountOfPositiveNumbers(numbers)
  const countOfNegativeNumbers = ArrayUtils.getCountOfNegativeNumbers(numbers)
  const countOf0 = ArrayUtils.getCountOfNumber(numbers, 0)
  const countOfMinus3 = ArrayUtils.getCountOfNumber(numbers, -3)
  const countOf5 = ArrayUtils.getCountOfNumber(numbers, 5)
  const countOf12 = ArrayUtils.getCountOfNumber(numbers, 12)
  const countOf100 = ArrayUtils.getCountOfNumber(numbers, 100)
  document.write(`
    <p>Кількість додатніх чисел: ${countOfPositiveNumbers}</p>
    <p>Кількість від'ємних чисел: ${countOfNegativeNumbers}</p>
    <p>кількість входжень числа 0: ${countOf0}</p>
    <p>кількість входжень числа -3: ${countOfMinus3}</p>
    <p>кількість входжень числа 5: ${countOf5}</p>
    <p>кількість входжень числа 12: ${countOf12}</p>
    <p>кількість входжень числа 100: ${countOf100}</p>
    `)
}
