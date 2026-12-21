"use strict";
// Задача 3. Користувач задає рік народження. Визначити кількість років користувача.
{
    function handleUserAge() {
        const errorContainer = document.querySelector('.error-container');
        const resultContainer = document.getElementById('result');
        try {
            errorContainer.innerText = '';
            resultContainer.innerText = '';
            const inputYear = document.querySelector('.input-year');
            const birthYear = Number(inputYear.value);
            const currentYear = new Date().getFullYear();
            if (birthYear <= 0)
                throw new Error(`Рік народження повинен бути > 0`);
            if (!Number.isInteger(birthYear))
                throw new Error(`Рік народження повинен бути цілим числом`);
            if (birthYear > currentYear)
                throw new Error(`Рік народження не може бути більше за поточний рік: ${currentYear}`);
            const userAge = currentYear - birthYear;
            resultContainer.innerText = `${userAge} роки/ів`;
        }
        catch (error) {
            errorContainer.innerText = error.message;
        }
    }
    document.getElementById('calc-age-btn').onclick = handleUserAge;
}
