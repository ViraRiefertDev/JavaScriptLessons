type Service = {
  title: string
  price: number
}
type FormDataType = {
  transport: Service[]
  meal: Service[]
  guide: Service[]
}
const formData: FormDataType = {
  transport: [
    { title: 'car', price: 1000 },
    { title: 'bus', price: 800 },
    { title: 'plane', price: 1500 },
  ],
  meal: [
    { title: 'breakfast', price: 300 },
    { title: 'lunch', price: 500 },
    { title: 'dinner', price: 800 },
  ],
  guide: [
    { title: 'Alex', price: 1800 },
    { title: 'Olga', price: 1600 },
    { title: 'Peter', price: 1700 },
  ],
}

function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1)
}

function createSelectElement(service: Service[], serviceTitle: string): HTMLSelectElement {
  const selectEl = document.createElement('select')
  selectEl.name = serviceTitle
  selectEl.onchange = calculateSum
  const optionElHidden = document.createElement('option')
  optionElHidden.innerText = `Select ${serviceTitle}`
  optionElHidden.value = ''
  optionElHidden.hidden = true
  selectEl.insertAdjacentElement('afterbegin', optionElHidden)
  for (const serviceItem of service) {
    const optionEl = document.createElement('option') as HTMLOptionElement
    optionEl.value = serviceItem.title
    optionEl.innerText = `${capitalize(serviceItem.title)} - ${serviceItem.price}`
    selectEl.append(optionEl)
  }
  return selectEl
}
function createCheckboxesOrRadioElement(
  service: Service[],
  serviceTitle: string,
  type: 'checkbox' | 'radio' = 'checkbox',
): HTMLDivElement {
  const container = document.createElement('div')
  for (const serviceItem of service) {
    const labelEl = document.createElement('label')
    const inputEl = document.createElement('input')
    inputEl.type = type
    inputEl.onchange = calculateSum
    inputEl.name = serviceTitle
    inputEl.value = serviceItem.title
    const labelText = document.createElement('span')
    labelText.innerText = `${capitalize(serviceItem.title)} - ${serviceItem.price}`
    labelEl.append(inputEl, labelText)
    container.append(labelEl)
  }
  return container
}
function showNewSum(sum: number) {
  const resultContainer = document.querySelector('.total-price span') as HTMLSpanElement
  resultContainer.innerText = sum.toString()
}
function calculateSum() {
  //Transport
  const selectEl = document.querySelector('[name= "transport"]') as HTMLSelectElement
  const transportPrice =
    formData.transport.find((service) => service.title === selectEl.value)?.price ?? 0
  //Meal
  const checkedMeals = document.querySelectorAll<HTMLInputElement>('input[name="meal"]:checked')
  const selectedMeals = Array.from(checkedMeals)
  const mealPrice = formData.meal
    .filter((service) => selectedMeals.some((inputEl) => inputEl.value === service.title))
    .reduce((sum, service) => sum + service.price, 0)
  //Guide
  const radioEl = document.querySelector<HTMLInputElement>('input[name="guide"]:checked')

  const guidePrice = formData.guide.find((service) => service.title === radioEl?.value)?.price ?? 0

  // Total
  const totalSum = transportPrice + mealPrice + guidePrice

  showNewSum(totalSum)
}

const selectEl = createSelectElement(formData.transport, 'transport')
const checkboxesEl = createCheckboxesOrRadioElement(formData.meal, 'meal')
const radiosEl = createCheckboxesOrRadioElement(formData.guide, 'guide', 'radio')
let stageContainer = document.querySelector('.stage-container--select')
stageContainer?.append(selectEl)
stageContainer = document.querySelector('.stage-container--checkbox') as HTMLDivElement
stageContainer.append(checkboxesEl)
stageContainer = document.querySelector('.stage-container--radio') as HTMLDivElement
stageContainer.append(radiosEl)
