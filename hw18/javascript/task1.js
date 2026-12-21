"use strict";
//  Розробити калькулятор
{
    const getSumOfTwoNumbers = (num1, num2) => num1 + num2;
    const getSubtractOfTwoNumbers = (num1, num2) => num1 - num2;
    const getMultiplyOfTwoNumbers = (num1, num2) => num1 * num2;
    const getDivideOfTwoNumbers = (num1, num2) => {
        if (num2 === 0)
            throw new Error(`Ділити на 0 заборонено!`);
        return num1 / num2;
    };
    function handleCalculation(operation) {
        const resultContainer = document.getElementById('result');
        const errorContainer = document.querySelector('.error-container');
        try {
            resultContainer.innerText = '';
            errorContainer.innerText = '';
            const inp1 = document.querySelector('.num-input1');
            const number1 = Number(inp1.value);
            const inp2 = document.querySelector('.num-input2');
            const number2 = Number(inp2.value);
            const result = operation(number1, number2);
            resultContainer.innerText = result.toFixed(2);
            inp1.value = '';
            inp2.value = '';
        }
        catch (error) {
            errorContainer.innerText = error.message;
        }
    }
    document.getElementById('add-btn').onclick = () => handleCalculation(getSumOfTwoNumbers);
    document.getElementById('subtract-btn').onclick = () => handleCalculation(getSubtractOfTwoNumbers);
    document.getElementById('multiply-btn').onclick = () => handleCalculation(getMultiplyOfTwoNumbers);
    document.getElementById('divide-btn').onclick = () => handleCalculation(getDivideOfTwoNumbers);
}
