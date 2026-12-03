"use strict";
// Задача 6. З використанням замикань розробити ітератор, тобто функцію, що буде поступово за окремими
// викликами видавати по одну букву наперед заданого слова.
// З використанням нього розробити гру «Прекладач».
// Виводимо для користувача опис цього слова і по одну букву користувач вводить переклад цього слова.
// Підрахувати кількість вгаданих букв.
if (confirm('Почати тестування?')) {
    function getRandomNumber(minNumber, maxNumber) {
        return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
    }
    function getLetterIterator(word) {
        let currentLetterIndex = 0;
        function getNextLetter() {
            return word[currentLetterIndex++];
        }
        return getNextLetter;
    }
    function startGame() {
        var _a;
        const wordsArray = ['cat', 'sun', 'book'];
        const descriptionsArray = [
            'Домашня тварина, яка полюбляє спати, муркотіти та ловити мишей.',
            'Зірка, яка освітлює та зігріває нашу планету.',
            'Предмет зі сторінками, який містить історії або корисну інформацію.',
        ];
        const randomWordIndex = getRandomNumber(0, wordsArray.length - 1);
        const randomWord = wordsArray[randomWordIndex];
        const randomDescription = descriptionsArray[randomWordIndex];
        let correctLettersCount = 0;
        const letterIterator = getLetterIterator(randomWord);
        alert(randomDescription);
        for (let i = 1; i <= randomWord.length; i++) {
            const userLetter = (_a = prompt(`Введіть ${i} букву: `, '')) !== null && _a !== void 0 ? _a : '';
            const letter = letterIterator();
            if (userLetter === letter)
                correctLettersCount++;
        }
        document.write(`
    <p>Загадане слово: ${randomWord}</p>
    <p>Kількість вгаданих букв ${correctLettersCount}</p>
      `);
    }
    startGame();
}
