"use strict";
// Задача 7. Відобразити падаючий сніг. Сніжинка з’являється у верхній частині
// екрану (top =0) і з випадковою швидкістю рухається вниз
// (у setInterval викликати метод, у якому додавати крок до top).
// Як тільки сніжинка досягає нижньої частини екрану (top>maxTop)
// вона знову повинна з’явитись у верхній частині екрану (top=0).
{
    class SnowFlake {
        constructor(maxContainerWidth, maxContainerHeight, snowFlakeURL, containerSelector) {
            this.maxContainerWidth = maxContainerWidth;
            this.maxContainerHeight = maxContainerHeight;
            this.snowFlakeURL = snowFlakeURL;
            this.containerSelector = containerSelector;
            this.width = this.generateRandomNumber(SnowFlake.minSnowFlakeWidth, SnowFlake.maxSnowFlakeWidth);
            this.left = 0;
            this.step = this.generateRandomNumber(SnowFlake.minStep, SnowFlake.maxStep);
            this.left = this.generateRandomNumber(0, this.maxContainerWidth - this.width);
            this.render();
            setInterval(this.changePosition.bind(this), 16);
        }
        generateRandomNumber(minNumber, maxNumber) {
            return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
        }
        generateSnowFlakeHTML() {
            const snowFlakeContainer = document.createElement('div');
            snowFlakeContainer.classList.add('snow-flake');
            snowFlakeContainer.style.width = `${this.width}px`;
            snowFlakeContainer.style.left = `${this.left}px`;
            snowFlakeContainer.style.top = `0px`;
            const snowflakeImg = document.createElement('img');
            snowflakeImg.src = this.snowFlakeURL;
            snowFlakeContainer.append(snowflakeImg);
            this.snowFlakeContainer = snowFlakeContainer;
            return snowFlakeContainer;
        }
        render() {
            const container = document.querySelector(this.containerSelector);
            if (container) {
                const snowFlakeEl = this.generateSnowFlakeHTML();
                container.append(snowFlakeEl);
            }
        }
        changePosition() {
            const snowFlake = this.snowFlakeContainer;
            if (snowFlake) {
                const currentlyTopPosition = parseInt(snowFlake.style.top);
                if (currentlyTopPosition < this.maxContainerHeight)
                    snowFlake.style.top = `${currentlyTopPosition + this.step}px`;
                else
                    snowFlake.style.top = `0px`;
            }
        }
    }
    SnowFlake.maxSnowFlakeWidth = 50;
    SnowFlake.minSnowFlakeWidth = 10;
    SnowFlake.minStep = 1;
    SnowFlake.maxStep = 3;
    const container = document.querySelector('.snowflake-container');
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    const snowFlakeURL = '../img/snow-flake.png';
    const snow1 = new SnowFlake(containerWidth, containerHeight, snowFlakeURL, '.snowflake-container');
    const countOfSnowFlakes = 20;
    const intervalID = setInterval(() => {
        for (let i = 1; i < countOfSnowFlakes; i++) {
            const snow1 = new SnowFlake(containerWidth, containerHeight, snowFlakeURL, '.snowflake-container');
        }
    }, 500);
    setTimeout(() => {
        clearInterval(intervalID);
    }, 5000);
}
