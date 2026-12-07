"use strict";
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
        constructor(numberToCheck) {
            this.correctAnswersCount = 0;
            this.incorrectAnswersCount = 0;
            this.numberToCheck = numberToCheck;
        }
        getRandomNumber() {
            const minNumber = 1;
            const maxNumber = 9;
            return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
        }
        generateExercise() {
            const multiplier = this.getRandomNumber();
            const exerciseMessage = `${this.numberToCheck} x ${multiplier} =`;
            return [multiplier, exerciseMessage];
        }
        checkCorrectAnswer(multiplier, userAnswer) {
            if (multiplier * this.numberToCheck === userAnswer) {
                this.correctAnswersCount++;
                return true;
            }
            this.incorrectAnswersCount++;
            return false;
        }
        render() {
            document.write(`
      <p>Кількість правильних відповідей: ${this.correctAnswersCount}</p>
      <p>Кількість неправильних відповідей: ${this.incorrectAnswersCount}</p>
      `);
        }
        startGame() {
            var _a;
            const isGameConfirmed = confirm(`Перевірка таблиці множення на ${this.numberToCheck}. Пограємо?`);
            if (!isGameConfirmed) {
                return;
            }
            do {
                const [multiplier, exerciseMessage] = this.generateExercise();
                const userAnswer = parseInt((_a = prompt(`Для виходу введіть 0\n${exerciseMessage}`, '1')) !== null && _a !== void 0 ? _a : '1');
                if (userAnswer === 0)
                    break;
                const isCorrect = this.checkCorrectAnswer(multiplier, userAnswer);
                alert(`${isCorrect ? 'Правильно! ' : 'Неправильно! '} ${exerciseMessage} ${this.numberToCheck * multiplier}`);
            } while (true);
            this.render();
        }
    }
    const multChecker2 = new MultChecker(2);
    multChecker2.startGame();
}
