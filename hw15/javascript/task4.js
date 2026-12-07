"use strict";
//Задача 4. Розробити клас BannerRotator
//* Поля
// Масив об’єктів ( графічних зображень та посилань на сайти)
//* методи
// Метод випадкового вибору об’єкта (графічного зображення та посилання)
// Метод виведення випадкового банера
if (confirm('Почати тестування?')) {
    class BannerRotator {
        constructor(bannerList) {
            this.bannerList = bannerList;
        }
        getRandomIndex() {
            return Math.floor(Math.random() * this.bannerList.length);
        }
        getRandomBanner() {
            const randomIndex = this.getRandomIndex();
            return this.bannerList[randomIndex];
        }
        showRandomBanner() {
            const randomBanner = this.getRandomBanner();
            document.write(`
        <a href="${randomBanner.link}" target="_blank" rel="noopener noreferrer">
          <img src="${randomBanner.imgUrl}" alt="Banner">
        </a>
        `);
        }
    }
    const banners = [
        {
            imgUrl: 'https://placehold.co/600x200/111111/FFFFFF?text=NIKE',
            link: 'https://www.nike.com',
        },
        {
            imgUrl: 'https://placehold.co/600x200/0058A3/FFDA1A?text=IKEA',
            link: 'https://www.ikea.com',
        },
        {
            imgUrl: 'https://placehold.co/600x200/FF0000/FFFFFF?text=LEGO',
            link: 'https://www.lego.com',
        },
        {
            imgUrl: 'https://placehold.co/600x200/232F3E/FF9900?text=Amazon',
            link: 'https://www.amazon.de',
        },
        {
            imgUrl: 'https://placehold.co/600x200/000000/FFFFFF?text=Adidas',
            link: 'https://www.adidas.de',
        },
        {
            imgUrl: 'https://placehold.co/600x200/E50914/FFFFFF?text=Netflix',
            link: 'https://www.netflix.com',
        },
        {
            imgUrl: 'https://placehold.co/600x200/1DB954/FFFFFF?text=Spotify',
            link: 'https://www.spotify.com',
        },
        {
            imgUrl: 'https://placehold.co/600x200/003791/FFFFFF?text=PlayStation',
            link: 'https://www.playstation.com',
        },
        {
            imgUrl: 'https://placehold.co/600x200/FF6900/FFFFFF?text=Xiaomi',
            link: 'https://www.mi.com',
        },
        {
            imgUrl: 'https://placehold.co/600x200/24292E/FFFFFF?text=GitHub',
            link: 'https://github.com',
        },
    ];
    const bannerRotator = new BannerRotator(banners);
    bannerRotator.showRandomBanner();
}
