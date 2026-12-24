"use strict";
// Задача 4. Дано 3 таблиці розмірності 3*3 з випадковими числами.
// Якщо відбувається клік на якійсь із клітинок, то до відповідної таблиці
// додається червона рамка (спробуйте додати можливість відображення
// кількості кліків біля назви таблиці з використанням відповідно доданого
// для цього атрибута).
const tableCount = 3;
const columnCount = 3;
const rowCount = 3;
const minNumber = 1;
const maxNumber = 100;
function getRandomNumber(minNumber, maxNumber) {
    return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
}
function getTable(rowCount, columnCount, minNumber, maxNumber, tableNumber) {
    const tableContainer = document.createElement('div');
    const tableTitle = document.createElement('h2');
    tableTitle.innerText = `Таблиця №${tableNumber}`;
    tableContainer.append(tableTitle);
    const tableEl = document.createElement('table');
    tableEl.setAttribute('data-click-count', '0');
    const clickCountContainer = document.createElement('p');
    clickCountContainer.innerText = `Кількість кліків: ${tableEl.dataset.clickCount}`;
    tableContainer.append(clickCountContainer);
    tableEl.style = 'border-collapse: collapse; text-align: center;';
    for (let row = 1; row <= rowCount; row++) {
        const trEl = document.createElement('tr');
        for (let column = 1; column <= columnCount; column++) {
            const tdEl = document.createElement('td');
            tdEl.style = 'border: 1px solid black; width: 80px; height: 80px;';
            tdEl.innerText = getRandomNumber(minNumber, maxNumber).toString();
            trEl.append(tdEl);
        }
        tableEl.append(trEl);
    }
    tableContainer.append(tableEl);
    return tableContainer;
}
function renderTables(tableCount, rowCount, columnCount, minNumber, maxNumber, container) {
    for (let table = 1; table <= tableCount; table++) {
        const tableEl = getTable(rowCount, columnCount, minNumber, maxNumber, table);
        container.append(tableEl);
    }
}
function clickHandler(event) {
    var _a;
    const el = event.target;
    if (el instanceof HTMLTableCellElement && el.tagName === 'TD') {
        const tables = document.querySelectorAll('table');
        for (const table of tables) {
            table.style.outline = 'none';
        }
        const table = el.closest('table');
        if (table) {
            table.style.outline = '3px solid red';
            table.dataset.clickCount = (Number((_a = table.dataset.clickCount) !== null && _a !== void 0 ? _a : 0) + 1).toString();
            const clickContainer = table.previousElementSibling;
            clickContainer.innerText = `Кількість кліків: ${table.dataset.clickCount}`;
        }
    }
}
const container = document.querySelector('.container');
renderTables(tableCount, rowCount, columnCount, minNumber, maxNumber, container);
container.addEventListener('click', clickHandler);
