"use strict";
//Дано 5 елементів input. При введенні значення у якийсь із них необхідно автоматично заповнювати інші
// (усі попередні у спадному порядку(кожен попередній має значення на 1 менше за наступний),
// усі наступні на 1 більше (кожен наступне на 1 більше за попереднього)
{
    const inputsCount = 5;
    function createInputEl(inputNumber) {
        const labelEl = document.createElement('label');
        const labelText = document.createElement('span');
        labelText.innerText = `Value ${inputNumber}`;
        const inputEl = document.createElement('input');
        inputEl.type = 'number';
        labelEl.append(labelText, inputEl);
        return labelEl;
    }
    function renderInputElements(inputsCount, container) {
        for (let i = 1; i <= inputsCount; i++) {
            const inputEl = createInputEl(i);
            container.insertAdjacentElement('beforeend', inputEl);
        }
    }
    function changeHandler(event) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        const inputEl = event.target;
        if (inputEl && inputEl.tagName === 'INPUT') {
            const inputValue = Number(inputEl.value);
            let nextInputValue = inputValue + 1;
            let previousInputValue = inputValue - 1;
            //наступні інпути
            let nextInputEl = (_b = (_a = inputEl.parentElement) === null || _a === void 0 ? void 0 : _a.nextElementSibling) === null || _b === void 0 ? void 0 : _b.lastElementChild;
            while (nextInputEl && nextInputEl.tagName === 'INPUT') {
                nextInputEl.value = nextInputValue.toString();
                nextInputValue = nextInputValue + 1;
                nextInputEl = (_d = (_c = nextInputEl.parentElement) === null || _c === void 0 ? void 0 : _c.nextElementSibling) === null || _d === void 0 ? void 0 : _d.lastElementChild;
            }
            //попередни інпути
            let previousInputEl = (_f = (_e = inputEl.parentElement) === null || _e === void 0 ? void 0 : _e.previousElementSibling) === null || _f === void 0 ? void 0 : _f.lastElementChild;
            while (previousInputEl && previousInputEl.tagName === 'INPUT') {
                previousInputEl.value = previousInputValue.toString();
                previousInputValue = previousInputValue - 1;
                previousInputEl = (_h = (_g = previousInputEl.parentElement) === null || _g === void 0 ? void 0 : _g.previousElementSibling) === null || _h === void 0 ? void 0 : _h.lastElementChild;
            }
        }
    }
    const container = document.querySelector('.container');
    renderInputElements(inputsCount, container);
    container.addEventListener('input', changeHandler);
}
