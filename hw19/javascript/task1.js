"use strict";
//  Дано 10 рядків тексту «Hello!» у окремих div. При кліку на якийсь із них усі наступні повинні бути зафарбовані у червоний колір.
{
    function clickHandler(event) {
        const el = event.target;
        if (el.classList.contains('element')) {
            const allElements = event.currentTarget
                .children;
            for (const element of allElements) {
                element.style.color = 'black';
            }
            let nextEl = el.nextElementSibling;
            while (nextEl && nextEl.classList.contains('element')) {
                nextEl.style.color = 'red';
                nextEl = nextEl.nextElementSibling;
            }
        }
    }
    const divsContainer = document.querySelector('.container');
    divsContainer === null || divsContainer === void 0 ? void 0 : divsContainer.addEventListener('click', clickHandler);
}
