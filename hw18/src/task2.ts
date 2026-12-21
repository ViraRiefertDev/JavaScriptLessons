{
  //Задача 2. Зробити конвертер валют (курси валют – константи у скрипті)
  const EUR_RATE = 48.5583
  const USD_RATE = 45.3275

  function handleCalculation(): void {
    const errorContainer = document.querySelector('.error-container') as HTMLDivElement
    const resultEurContainer = document.getElementById('result-eur') as HTMLOutputElement
    const resultUsdContainer = document.getElementById('result-usd') as HTMLOutputElement
    resultEurContainer.innerText = ''
    resultUsdContainer.innerText = ''
    errorContainer.innerText = ''
    try {
      const input = document.querySelector('.num-input1') as HTMLInputElement
      const amountInUah = Number(input.value)
      if (amountInUah < 0) throw new Error(`Сума у гривнях не може бути від'ємною`)
      const amountInEUR = amountInUah / EUR_RATE
      const amountInUSD = amountInUah / USD_RATE
      resultEurContainer.innerText = amountInEUR.toFixed(2)
      resultUsdContainer.innerText = amountInUSD.toFixed(2)
    } catch (error: any) {
      errorContainer.innerText = error.message
    }
  }

  document.getElementById('convert-btn')!.onclick = handleCalculation
}
