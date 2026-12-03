"use strict";
//З використанням замикань розробити ітератор, тобто функцію, що буде поступово за окремими викликами
// видавати по одне значення від заданого мінімального до заданого максимального.
// Якщо значення досягне максимального, то наступним буде мінімальне значення.
// З використанням цієї функції реалізувати перебір номерів місяців.
if (confirm('Почати тестування?')) {
    function getIterator(minNumber, maxNumber) {
        let currentNumber = minNumber;
        function getNextNumber() {
            if (currentNumber > maxNumber)
                currentNumber = minNumber;
            return currentNumber++;
        }
        return getNextNumber;
    }
    const MIN_MONTH_NUMBER = 1;
    const MAX_MONTH_NUMBER = 12;
    const monthIterator = getIterator(MIN_MONTH_NUMBER, MAX_MONTH_NUMBER);
    for (let i = 1; i < 20; i++) {
        const month = monthIterator();
        document.write(`${month}<br>`);
    }
}
