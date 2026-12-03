"use strict";
//При старті питаємо у користувача чи хоче він читати новини.
// Якщо так, то одразу переходимо до сайту Ukr.Net, якщо ні, то через 20 секунд самі переходимо
// на сайт ukr.net. Для цього через 20 секунд після відкриття треба виконати команду
if (confirm('Почати тестування?')) {
    function redirectToNews() {
        window.location.href = 'https://www.ukr.net/';
    }
    const timerId = setTimeout(redirectToNews, 20000);
    const userAnswer = confirm('Чи хочете ви почитати новини?');
    if (userAnswer) {
        clearTimeout(timerId);
        redirectToNews();
    }
}
