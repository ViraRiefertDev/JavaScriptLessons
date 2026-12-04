"use strict";
// Описати масив об’єктів – сайтів розроблених компанією з такими властивостями
// ----- Властивості ------
// назва компанії на час розробки (назву періодично змінюють)
// власник компанії
// споснсори (масив спонсорів)
//       * прізвище спонсора
//       * ім’я  спонсора
//       * сума вкладень спонсора
// рік випуску
// вартість сайту
if (confirm('Почати тестування?')) {
    const websites = [
        {
            companyName: 'PixelStorm',
            companyOwner: 'Olga Kovalenko',
            sponsors: [
                { lastName: 'Shevchenko', firstName: 'Andrii', investmentAmount: 5000 },
                { lastName: 'Melnyk', firstName: 'Anna', investmentAmount: 3000 },
            ],
            releaseYear: 2005,
            websiteCost: 7000,
        },
        {
            companyName: 'CodeGalaxy',
            companyOwner: 'Olga Kovalenko',
            sponsors: [
                { lastName: 'Bondarenko', firstName: 'Ivan', investmentAmount: 80000 },
                { lastName: 'Savchenko', firstName: 'Iryna', investmentAmount: 45000 },
            ],
            releaseYear: 2009,
            websiteCost: 35000,
        },
        {
            companyName: 'DigitalPhoenix',
            companyOwner: 'Olga Kovalenko',
            sponsors: [
                { lastName: 'Shevchenko', firstName: 'Andrii', investmentAmount: 40000 },
                { lastName: 'Tkachenko', firstName: 'Maria', investmentAmount: 35000 },
                { lastName: 'Kravchenko', firstName: 'Oleh', investmentAmount: 25000 },
            ],
            releaseYear: 2015,
            websiteCost: 28000,
        },
        {
            companyName: 'WebAlchemy',
            companyOwner: 'Olga Kovalenko',
            sponsors: [{ lastName: 'Melnyk', firstName: 'Anna', investmentAmount: 15000 }],
            releaseYear: 2000,
            websiteCost: 6000,
        },
        {
            companyName: 'NeonFox',
            companyOwner: 'Ruslan Boyko',
            sponsors: [],
            releaseYear: 1999,
            websiteCost: 4500,
        },
        {
            companyName: 'CyberDragon',
            companyOwner: 'Ruslan Boyko',
            sponsors: [
                { lastName: 'Bondarenko', firstName: 'Ivan', investmentAmount: 90000 },
                { lastName: 'Savchenko', firstName: 'Iryna', investmentAmount: 60000 },
            ],
            releaseYear: 2020,
            websiteCost: 85000,
        },
        {
            companyName: 'QuantumPixel',
            companyOwner: 'Ruslan Boyko',
            sponsors: [
                { lastName: 'Tkachenko', firstName: 'Maria', investmentAmount: 12000 },
                { lastName: 'Kravchenko', firstName: 'Oleh', investmentAmount: 8000 },
            ],
            releaseYear: 2010,
            websiteCost: 10000,
        },
        {
            companyName: 'CosmicByte',
            companyOwner: 'Ruslan Boyko',
            sponsors: [
                { lastName: 'Shevchenko', firstName: 'Andrii', investmentAmount: 70000 },
                { lastName: 'Savchenko', firstName: 'Iryna', investmentAmount: 50000 },
                { lastName: 'Melnyk', firstName: 'Anna', investmentAmount: 30000 },
            ],
            releaseYear: 2020,
            websiteCost: 65000,
        },
        {
            companyName: 'MoonlightLabs',
            companyOwner: 'Viktoria Lysenko',
            sponsors: [],
            releaseYear: 2007,
            websiteCost: 3000,
        },
        {
            companyName: 'InfinityForge',
            companyOwner: 'Viktoria Lysenko',
            sponsors: [
                { lastName: 'Bondarenko', firstName: 'Ivan', investmentAmount: 100000 },
                { lastName: 'Tkachenko', firstName: 'Maria', investmentAmount: 80000 },
                { lastName: 'Kravchenko', firstName: 'Oleh', investmentAmount: 60000 },
                { lastName: 'Savchenko', firstName: 'Iryna', investmentAmount: 40000 },
            ],
            releaseYear: 2025,
            websiteCost: 120000,
        },
    ];
    //! Знайти:
    //! 1) загальну вартість усіх сайтів
    function calculateTotalWebsitesCost(websites) {
        return websites.reduce((totalCost, website) => totalCost + website.websiteCost, 0);
    }
    const totalWebsiteCost = calculateTotalWebsitesCost(websites);
    //! 2) кількість сайтів, що було зроблено між 2000 та 2009 рр.
    function getCountWebsitesByYearRange(minYear, maxYear, websites) {
        return websites.reduce((count, website) => website.releaseYear >= minYear && website.releaseYear <= maxYear ? count + 1 : count, 0);
    }
    const countWebsitesByYearRange = getCountWebsitesByYearRange(2000, 2009, websites);
    //! 3) кількість сайтів, де сума спонсорських вкладень була більшою за 100000
    function calculateTotalSponsorInvestment(website) {
        return website.sponsors.reduce((sum, sponsor) => sum + sponsor.investmentAmount, 0);
    }
    function getCountWebsitesByMinSponsorInvestment(websites, minInvestment) {
        return websites.reduce((count, website) => calculateTotalSponsorInvestment(website) > minInvestment ? count + 1 : count, 0);
    }
    const countWebsitesByMinSponsorInvestment = getCountWebsitesByMinSponsorInvestment(websites, 100000);
    //! 4) створити загальний список усіх спонсорів (поки можуть повторюватись, просто зібрати усі у масив)
    function getallSponsors(websites) {
        return websites.flatMap((website) => website.sponsors);
        //Варіант 2
        // const sponsorsArray: Sponsor[] = []
        // websites.forEach((website) => sponsorsArray.push(...website.sponsors))
        // return sponsorsArray
    }
    const allSponsors = getallSponsors(websites);
    function getCostsByYears(websites) {
        return websites.reduce((result, website) => {
            var _a;
            const { releaseYear, websiteCost } = website;
            result[releaseYear] = ((_a = result[releaseYear]) !== null && _a !== void 0 ? _a : 0) + websiteCost;
            return result;
        }, {});
    }
    function getYearWithMaxCost(websites) {
        const yearCosts = getCostsByYears(websites);
        const [year] = Object.entries(yearCosts).reduce((max, current) => current[1] > max[1] ? current : max);
        return Number(year);
    }
    const yearWithMaxCost = getYearWithMaxCost(websites);
    //! 6) упорядкувати список за спаданням прибутку
    websites.sort((a, b) => b.websiteCost - a.websiteCost);
    //! 7) Створити 2 окремих списки з копіями об’єктів, що містять сайти з вартістю до 10000 і більше 10000
    //* 1.Варіант
    // const websitesWithCostAbove10000: Website[] = JSON.parse(
    //   JSON.stringify(websites.filter((website) => website.websiteCost > 10000)),
    // )
    // const websitesWithCostUpTo10000: Website[] = JSON.parse(
    //   JSON.stringify(websites.filter((website) => website.websiteCost <= 10000)),
    // )
    //* 2.Варіант
    const websitesWithCostAbove10000 = [];
    const websitesWithCostUpTo10000 = [];
    websites.forEach((website) => {
        const websiteCopy = JSON.parse(JSON.stringify(website));
        if (websiteCopy.websiteCost > 10000)
            websitesWithCostAbove10000.push(websiteCopy);
        else
            websitesWithCostUpTo10000.push(websiteCopy);
    });
    document.write(`
    <p>Загальна вартість усіх сайтів: ${totalWebsiteCost} грн.</p>
    <p>Кількість сайтів, що було зроблено між 2000 та 2009 рр.: ${countWebsitesByYearRange}</p>
    <p>Кількість сайтів, де сума спонсорських вкладень була більшою за 100000: ${countWebsitesByMinSponsorInvestment}</p>
    <p>Список інвесторів:${allSponsors.map((sponsor) => `${sponsor.lastName} ${sponsor.firstName}`).join(', ')}</p>
    <p>Рік, коли прибуток був найбільшим: ${yearWithMaxCost}</p>
    <p>Вартість сайтів за спаданням: ${websites.map((website) => website.websiteCost).join(' -> ')}</p>
    <p>Вартість сайтів до 10000: ${websitesWithCostUpTo10000.map((website) => website.websiteCost).join(' -> ')}</p>
    <p>Вартість сайтів більше 10000: ${websitesWithCostAbove10000.map((website) => website.websiteCost).join(' -> ')}</p>
    `);
}
