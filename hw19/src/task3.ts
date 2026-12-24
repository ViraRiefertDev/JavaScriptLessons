// Задача 3. Дано 5 випадковим чином згенерованих нумерованих списків з
// рандомними числами (кількість елементів у списку випадкова від 1 до 10,
// елементи випадкові – від 1 до 100). При натисненні на кнопку нумеровані
// списки з парною кількістю елементів зафарбувати у зелений колір,
// інші у червоний.

{
  const maxElNumber = 10
  const minElNumber = 1
  const maxNumber = 100
  const minNumber = 1
  const countOfLists = 5
  function getRandomNumber(minNumber: number, maxNumber: number): number {
    return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber
  }

  function getOlList(
    minElNumber: number,
    maxElNumber: number,
    minNumber: number,
    maxNumber: number,
  ): HTMLOListElement {
    const olEl = document.createElement('ol')
    const elNumber = getRandomNumber(minElNumber, maxElNumber)
    for (let i = 1; i <= elNumber; i++) {
      const liElement = document.createElement('li')
      const randomNumber = getRandomNumber(minNumber, maxNumber)
      liElement.innerText = randomNumber.toString()
      olEl.append(liElement)
    }
    return olEl
  }
  function renderOlLists(
    listNumber: number,
    minElNumber: number,
    maxElNumber: number,
    minNumber: number,
    maxNumber: number,
    container: HTMLDivElement,
  ): void {
    for (let i = 0; i < listNumber; i++) {
      const olList = getOlList(minElNumber, maxElNumber, minNumber, maxNumber)
      container.insertAdjacentElement('beforeend', olList)
    }
  }
  function clickHandler() {
    const olLists = document.querySelectorAll('ol')
    for (const list of olLists) {
      let color = list.children.length % 2 === 0 ? 'green' : 'red'
      list.style.backgroundColor = color
    }
  }
  const container = document.querySelector('.container') as HTMLDivElement
  renderOlLists(countOfLists, minElNumber, maxElNumber, minNumber, maxNumber, container)
  const button = document.querySelector('.button-container button') as HTMLButtonElement
  button.onclick = clickHandler
}
