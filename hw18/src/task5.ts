// Задача 5. Відобразити таблицю з випадковими числами
// (її треба динамічно створити і вставити на сторінку).
// Кількість рядків і стовпців задає користувач.

{
  function getRandomNumber(minNumber: number, maxNumber: number): number {
    return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber
  }
  function getInputValue(inputClass: string): number {
    const inputEl = document.querySelector(`.${inputClass}`) as HTMLInputElement
    return Number(inputEl.value)
  }
  function createRandomTable(
    rowNumber: number,
    colNumber: number,
    minNumber: number,
    maxNumber: number,
  ): HTMLTableElement {
    const tableContainer = document.createElement('table')
    const tbodyElement = document.createElement('tbody')
    for (let rowIndex = 0; rowIndex < rowNumber; rowIndex++) {
      const rowElement = document.createElement('tr')
      for (let colIndex = 0; colIndex < colNumber; colIndex++) {
        const cellElement = document.createElement('td')
        cellElement.innerText = getRandomNumber(minNumber, maxNumber).toString()
        rowElement.append(cellElement)
      }
      tbodyElement.append(rowElement)
    }
    tableContainer.append(tbodyElement)
    return tableContainer
  }

  function buttonHandler(): void {
    const tableContainer = document.querySelector('.table-container')
    tableContainer!.innerHTML = ''
    const rowNumber = getInputValue('row-input')
    const columnNumber = getInputValue('column-input')
    const tableElement = createRandomTable(rowNumber, columnNumber, 1, 100)
    tableContainer?.append(tableElement)
  }

  document.getElementById('btn')!.onclick = buttonHandler
}
