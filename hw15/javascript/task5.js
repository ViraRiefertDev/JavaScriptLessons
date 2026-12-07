"use strict";
//Задача 5. Розробити клас «Керівник танців»
//* Поля
// Масив імен хлопців
// Масив імен дівчат
//* Методи
// Метод випадкового вибору імені хлопця
// Метод випадкового вибору імені дівчини
// Метод виведення пари для танців
// Метод run , який ініціює через кожні 5 секунд виведення нової пари для танців
if (confirm('Почати тестування?')) {
    class DanceManager {
        constructor(boysNames, girlsNames) {
            this.boysNames = boysNames;
            this.girlsNames = girlsNames;
        }
        getRandomIndex(countOfElements) {
            return Math.floor(Math.random() * countOfElements);
        }
        getRandomBoyName() {
            const randomIndex = this.getRandomIndex(this.boysNames.length);
            return this.boysNames[randomIndex];
        }
        getRandomGirlName() {
            const randomIndex = this.getRandomIndex(this.girlsNames.length);
            return this.girlsNames[randomIndex];
        }
        showRandomDancePaar() {
            const girlName = this.getRandomGirlName();
            const boyName = this.getRandomBoyName();
            document.write(`
        <p>Пара для танців: ${boyName} - ${girlName}</p>
        `);
        }
        run() {
            setInterval(() => this.showRandomDancePaar(), 5000);
        }
    }
    const girls = [
        'Олена',
        'Марія',
        'Софія',
        'Анна',
        'Катерина',
        'Вікторія',
        'Юлія',
        'Дарина',
    ];
    const boys = [
        'Андрій',
        'Максим',
        'Олександр',
        'Дмитро',
        'Артем',
        'Владислав',
        'Богдан',
        'Микита',
        'Іван',
        'Роман',
    ];
    const danceManager = new DanceManager(boys, girls);
    danceManager.run();
}
