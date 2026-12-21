// Задача 6. Користувач задає кількість оцінок і натискає на
// кнопку «get table». В результаті формується таблиця з input,
// куди користувач вводить оцінки.
// Після цього натискає на кнопку “get average” і знаходить середнє
// значення.
{
  function getAverage(numbers: number[]): number {
    return numbers.reduce((sum, number) => number + sum) / numbers.length
  }
  function createTable(columnCount: number): HTMLTableElement {
    const tableContainer = document.createElement('table')
    const tbodyElement = document.createElement('tbody')
    const rowElement = document.createElement('tr')
    for (let colIndex = 0; colIndex < columnCount; colIndex++) {
      const inputEl = document.createElement('input')
      inputEl.type = 'number'
      inputEl.oninput = () => {
        inputEl.classList.remove('error')
      }
      const cellElement = document.createElement('td')
      cellElement.append(inputEl)
      rowElement.append(cellElement)
    }
    tbodyElement.append(rowElement)

    tableContainer.append(tbodyElement)
    return tableContainer
  }
  function getInputValue(inputEl: HTMLInputElement): number {
    const inputValue = Number(inputEl.value)
    if (inputValue <= 0) {
      inputEl.classList.add('error')
      throw new Error(`Виділене поле має не коректне або відсутнє значення`)
    }
    return inputValue
  }
  function createTableButtonHandler() {
    const resultContainer = document.querySelector('.result-container span') as HTMLSpanElement
    const tableContainer = document.querySelector('.table-container') as HTMLDivElement
    const errorContainer = document.querySelector('.error-container') as HTMLDivElement
    const inputEl = document.getElementById('price-number') as HTMLInputElement
    inputEl.oninput = () => {
      inputEl.classList.remove('error')
    }
    errorContainer.innerText = ''
    tableContainer.innerHTML = ''
    resultContainer.innerText = ''
    try {
      const gradeCount = getInputValue(inputEl)
      if (!Number.isInteger(gradeCount)) {
        inputEl.classList.add('error')
        throw new Error(`Кількість оцінок повинна бути цілим додатнім числом!`)
      }
      const tableEL = createTable(gradeCount)
      tableContainer.append(tableEL)
    } catch (error: any) {
      errorContainer.innerText = error.message
    }
  }
  function getAverageButtonHandler() {
    const resultContainer = document.querySelector('.result-container span') as HTMLSpanElement
    const errorContainer = document.querySelector('.error-container') as HTMLDivElement
    errorContainer.innerText = ''
    resultContainer.innerText = ''
    try {
      const tableEl = document.querySelector('table')
      if (!tableEl)
        throw new Error(
          `Таблиця ще не побудована!! Введіть кількість оцінок і нажміть кнопку get table`,
        )
      const tableInputs = tableEl.querySelectorAll('input')
      const inputsValues: number[] = []
      for (const inputEl of tableInputs) {
        const inputValue = getInputValue(inputEl)
        inputsValues.push(inputValue)
      }
      const averageValue = getAverage(inputsValues)
      resultContainer.innerText = averageValue.toFixed(2)
    } catch (error: any) {
      errorContainer.innerText = error.message
    }
  }
  document.getElementById('get-table-btn')!.onclick = createTableButtonHandler
  document.getElementById('get-sum-btn')!.onclick = getAverageButtonHandler
}
