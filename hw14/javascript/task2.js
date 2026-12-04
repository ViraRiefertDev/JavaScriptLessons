"use strict";
// Задача 2. Розробити функцію, у яку передають об’єкт (день, місяць, рік).
// Визначити, який буде рік через N місяців.
if (confirm('Почати тестування?')) {
    // 1.Варіант
    // function getYearAfterMonths(date: DateInfo, monthsToAdd: number): number {
    //   const MONTHS_IN_YEAR = 12
    //   const { month, year } = date
    //   return Math.floor((monthsToAdd - 1 + month) / MONTHS_IN_YEAR) + year
    // }
    // 2.Варіант
    function getYearAfterMonths({ month, year }, monthsToAdd) {
        const MONTHS_IN_YEAR = 12;
        // const { month, year } = date
        return Math.floor((monthsToAdd - 1 + month) / MONTHS_IN_YEAR) + year;
    }
    const date = {
        day: 23,
        month: 12,
        year: 2000,
    };
    const monthsToAdd = 13;
    const futureYear = getYearAfterMonths(date, monthsToAdd);
    document.write(`
    <p>Якщо сьогодні ${date.day}.${date.month}.${date.year} то через ${monthsToAdd} місяців буде ${futureYear} рік</p>
    `);
}
// const monthsInYear = 12
// const monthNumber = parseInt(prompt('Введіть номер місяця', 12))
// const monthsToAdd = parseInt(prompt('Введіть кількість місяців: ', 12))
// const monthInFuture = (monthNumber - 1 + monthsToAdd) % monthsInYear + 1
// document.write(`
//   <p>Якщо зараз ${monthNumber} місяць, то через ${monthsToAdd} місяця/ів буде ${monthInFuture} місяць</p>
//   `)
