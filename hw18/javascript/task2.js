"use strict";
{
    //Задача 2. Зробити конвертер валют (курси валют – константи у скрипті)
    const EUR_RATE = 48.5583;
    const USD_RATE = 45.3275;
    function handleCalculation() {
        const errorContainer = document.querySelector('.error-container');
        const resultEurContainer = document.getElementById('result-eur');
        const resultUsdContainer = document.getElementById('result-usd');
        resultEurContainer.innerText = '';
        resultUsdContainer.innerText = '';
        errorContainer.innerText = '';
        try {
            const input = document.querySelector('.num-input1');
            const amountInUah = Number(input.value);
            if (amountInUah < 0)
                throw new Error(`Сума у гривнях не може бути від'ємною`);
            const amountInEUR = amountInUah / EUR_RATE;
            const amountInUSD = amountInUah / USD_RATE;
            resultEurContainer.innerText = amountInEUR.toFixed(2);
            resultUsdContainer.innerText = amountInUSD.toFixed(2);
        }
        catch (error) {
            errorContainer.innerText = error.message;
        }
    }
    document.getElementById('convert-btn').onclick = handleCalculation;
}
