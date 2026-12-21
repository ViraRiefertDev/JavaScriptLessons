//  Розробити калькулятор

{
  const getSumOfTwoNumbers = (num1: number, num2: number): number => num1 + num2
  const getSubtractOfTwoNumbers = (num1: number, num2: number): number => num1 - num2
  const getMultiplyOfTwoNumbers = (num1: number, num2: number): number => num1 * num2
  const getDivideOfTwoNumbers = (num1: number, num2: number): number => {
    if (num2 === 0) throw new Error(`Ділити на 0 заборонено!`)
    return num1 / num2
  }

  function handleCalculation(operation: (number1: number, number2: number) => number): void {
    const resultContainer = document.getElementById('result') as HTMLOutputElement
    const errorContainer = document.querySelector('.error-container') as HTMLDivElement
    try {
      resultContainer.innerText = ''
      errorContainer.innerText = ''
      const inp1 = document.querySelector('.num-input1') as HTMLInputElement
      const number1 = Number(inp1.value)
      const inp2 = document.querySelector('.num-input2') as HTMLInputElement
      const number2 = Number(inp2.value)
      const result = operation(number1, number2)
      resultContainer!.innerText = result.toFixed(2)
      inp1.value = ''
      inp2.value = ''
    } catch (error: any) {
      errorContainer!.innerText = error.message
    }
  }

  document.getElementById('add-btn')!.onclick = () => handleCalculation(getSumOfTwoNumbers)
  document.getElementById('subtract-btn')!.onclick = () =>
    handleCalculation(getSubtractOfTwoNumbers)
  document.getElementById('multiply-btn')!.onclick = () =>
    handleCalculation(getMultiplyOfTwoNumbers)
  document.getElementById('divide-btn')!.onclick = () => handleCalculation(getDivideOfTwoNumbers)
}
