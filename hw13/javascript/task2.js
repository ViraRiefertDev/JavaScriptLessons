"use strict";
//Задача 2.  Дано масив імен спортсменів. Розробити програму для виведення усіх можливих результатів змагань (списки імен у відповідності до місць, які вони займуть).
if (confirm('Почати тестування?')) {
    function generateAllRankings(currentRanking, remainingAthletes) {
        if (remainingAthletes.length === 0)
            document.write(`${currentRanking}<br>`);
        else {
            for (let i = 0; i < remainingAthletes.length; i++) {
                const nextRanking = [...currentRanking, remainingAthletes[i]];
                const nextRemainingAthletes = remainingAthletes.filter((_, ind) => ind !== i);
                generateAllRankings(nextRanking, nextRemainingAthletes);
            }
        }
    }
    const athletes = ['Olga', 'Vira', 'Ruslan'];
    generateAllRankings([], athletes);
}
