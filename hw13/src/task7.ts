// Задача 7. Тренажер додавання.
// Кожні 10 секунд користувачу задають випадковий приклад з додавання двох цифр і робиться перевірка.

if (confirm('Почати тестування?')) {
  function getRandomNumber(minNumber: number, maxNumber: number): number {
    return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber
  }
  function generateAdditionExample(): [string, number] {
    const MIN_NUMBER = 0
    const MAX_NUMBER = 9
    const firstRandomNumber = getRandomNumber(MIN_NUMBER, MAX_NUMBER)
    const secondRandomNumber = getRandomNumber(MIN_NUMBER, MAX_NUMBER)
    const correctAnswer = firstRandomNumber + secondRandomNumber
    const additionExample = `${firstRandomNumber} + ${secondRandomNumber}`
    return [additionExample, correctAnswer]
  }

  function runAdditionExercise(): void {
    const [additionExample, correctAnswer] = generateAdditionExample()
    const userAnswer = parseInt(prompt(`${additionExample}`, '') ?? '0')
    const messagePrefix = userAnswer === correctAnswer ? 'Правильно' : 'Неправильно'
    alert(`${messagePrefix}: ${additionExample}=${correctAnswer}`)
  }

  setInterval(runAdditionExercise, 10000)
}
