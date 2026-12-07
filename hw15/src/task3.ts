// Задача 3. Розробити клас MultChecker для перевірки таблиці множення
//* Поля
// Число, яке перевіряємо (наприклад, перевірка частини таблиці множення на 7)
// Кількість правильних відповідей
// Кількість неправильних відповідей
//* Методи
// Генерування прикладу (метод випадковим чином визначає друге число, перше число фіксоване)
// Перевірка правильності вказаної відповіді
// render - виведення інформації про тестування на екран

if (confirm('Почати тестування?')) {
  class MultChecker {
    numberToCheck: number
    correctAnswersCount = 0
    incorrectAnswersCount = 0

    constructor(numberToCheck: number) {
      this.numberToCheck = numberToCheck
    }
    getRandomNumber() {
      const minNumber = 1
      const maxNumber = 9
      return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber
    }
    generateExercise(): [number, string] {
      const multiplier = this.getRandomNumber()
      const exerciseMessage = `${this.numberToCheck} x ${multiplier} =`
      return [multiplier, exerciseMessage]
    }
    checkCorrectAnswer(multiplier: number, userAnswer: number): boolean {
      if (multiplier * this.numberToCheck === userAnswer) {
        this.correctAnswersCount++
        return true
      }
      this.incorrectAnswersCount++
      return false
    }
    render(): void {
      document.write(`
      <p>Кількість правильних відповідей: ${this.correctAnswersCount}</p>
      <p>Кількість неправильних відповідей: ${this.incorrectAnswersCount}</p>
      `)
    }
    startGame() {
      const isGameConfirmed = confirm(
        `Перевірка таблиці множення на ${this.numberToCheck}. Пограємо?`,
      )
      if (!isGameConfirmed) {
        return
      }
      do {
        const [multiplier, exerciseMessage] = this.generateExercise()
        const userAnswer = parseInt(prompt(`Для виходу введіть 0\n${exerciseMessage}`, '1') ?? '1')
        if (userAnswer === 0) break
        const isCorrect = this.checkCorrectAnswer(multiplier, userAnswer)
        alert(
          `${isCorrect ? 'Правильно! ' : 'Неправильно! '} ${exerciseMessage} ${this.numberToCheck * multiplier}`,
        )
      } while (true)

      this.render()
    }
  }

  const multChecker2 = new MultChecker(2)
  multChecker2.startGame()
}
