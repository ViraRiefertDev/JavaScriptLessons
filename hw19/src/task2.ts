//Дано 5 елементів input. При введенні значення у якийсь із них необхідно автоматично заповнювати інші
// (усі попередні у спадному порядку(кожен попередній має значення на 1 менше за наступний),
// усі наступні на 1 більше (кожен наступне на 1 більше за попереднього)

{
  const inputsCount = 5
  function createInputEl(inputNumber: number): HTMLLabelElement {
    const labelEl = document.createElement('label')
    const labelText = document.createElement('span')
    labelText.innerText = `Value ${inputNumber}`
    const inputEl = document.createElement('input')
    inputEl.type = 'number'
    labelEl.append(labelText, inputEl)
    return labelEl
  }
  function renderInputElements(inputsCount: number, container: HTMLDivElement): void {
    for (let i = 1; i <= inputsCount; i++) {
      const inputEl = createInputEl(i)
      container.insertAdjacentElement('beforeend', inputEl)
    }
  }

  function changeHandler(event: Event) {
    const inputEl = event.target as HTMLInputElement | null
    if (inputEl && inputEl.tagName === 'INPUT') {
      const inputValue = Number(inputEl.value)
      let nextInputValue = inputValue + 1
      let previousInputValue = inputValue - 1
      //наступні інпути
      let nextInputEl = inputEl.parentElement?.nextElementSibling?.lastElementChild as
        | HTMLInputElement
        | undefined
        | null
      while (nextInputEl && nextInputEl.tagName === 'INPUT') {
        nextInputEl.value = nextInputValue.toString()
        nextInputValue = nextInputValue + 1
        nextInputEl = nextInputEl.parentElement?.nextElementSibling?.lastElementChild as
          | HTMLInputElement
          | undefined
          | null
      }
      //попередни інпути
      let previousInputEl = inputEl.parentElement?.previousElementSibling?.lastElementChild as
        | HTMLInputElement
        | undefined
        | null
      while (previousInputEl && previousInputEl.tagName === 'INPUT') {
        previousInputEl.value = previousInputValue.toString()
        previousInputValue = previousInputValue - 1
        previousInputEl = previousInputEl.parentElement?.previousElementSibling
          ?.lastElementChild as HTMLInputElement | undefined | null
      }
    }
  }

  const container = document.querySelector('.container') as HTMLDivElement
  renderInputElements(inputsCount, container)
  container.addEventListener('input', changeHandler)
}
