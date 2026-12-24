"use strict";
// Задача 6. Дано список спортсменів. Потрібно сформувати список тих, які будуть брати
// участь у змаганні. При цьому є два стовпці.
// В одному відображені всі спортсмени, в іншому – список тих, хто був вибраний.
// При натисканні на зелену стрілку спортсмен переміщається у список для змагань.
// При натисканні на червону стрілку спортсмен переміщається у загальний список.
{
    const allAthletes = [
        {
            id: 1,
            name: 'John Depp',
        },
        {
            id: 2,
            name: 'Sara Wik',
        },
        {
            id: 3,
            name: 'Den Miro',
        },
        {
            id: 4,
            name: 'Alan Woo',
        },
        {
            id: 5,
            name: 'Olga Sich',
        },
        {
            id: 6,
            name: 'Ivan Hal',
        },
    ];
    const selectedAthletes = [];
    function getAthleteEl(athlete, isSelected) {
        //liEl
        const liEl = document.createElement('li');
        liEl.classList.add('athletes__item');
        liEl.setAttribute('data-id', `${athlete.id}`);
        //title
        const athleteNameEl = document.createElement('span');
        athleteNameEl.classList.add('athletes__name');
        athleteNameEl.innerText = athlete.name;
        liEl.append(athleteNameEl);
        //button
        const actionButtonEl = document.createElement('button');
        actionButtonEl.classList.add('athletes__button');
        const actionName = isSelected ? 'remove' : 'select';
        actionButtonEl.setAttribute('data-action', actionName);
        actionButtonEl.setAttribute('aria-label', `${actionName} athlete`);
        //img
        const buttonImgEl = document.createElement('img');
        const imgURL = isSelected ? '../img/arrow-red.png' : '../img/arrow-green.png';
        buttonImgEl.classList.add('athletes__arrow');
        if (isSelected)
            buttonImgEl.classList.add('athletes__arrow--back');
        buttonImgEl.setAttribute('src', imgURL);
        buttonImgEl.setAttribute('alt', '');
        //--------------
        actionButtonEl.append(buttonImgEl);
        liEl.append(actionButtonEl);
        return liEl;
    }
    function getAthleteListSection(athletesList, isSelected) {
        //section
        const sectionEl = document.createElement('section');
        sectionEl.classList.add('athletes');
        //title
        const titleEl = document.createElement('h2');
        titleEl.classList.add('athletes__title');
        const title = isSelected ? 'Обрані для змагання' : 'Загальний список';
        titleEl.innerText = title;
        sectionEl.append(titleEl);
        //listEl
        const listEl = document.createElement('ul');
        listEl.classList.add('athletes__list');
        const idName = isSelected ? 'selected-athletes' : 'all-athletes';
        listEl.id = idName;
        for (const athlete of athletesList) {
            const liEl = getAthleteEl(athlete, isSelected);
            listEl.append(liEl);
        }
        sectionEl.append(listEl);
        return sectionEl;
    }
    function rerenderLists(container, allAthletes, selectedAthletes) {
        container.innerHTML = '';
        const allAthletesList = getAthleteListSection(allAthletes, false);
        const selectedAthletesList = getAthleteListSection(selectedAthletes, true);
        container.append(allAthletesList, selectedAthletesList);
    }
    function moveAthlete(athleteId, sourceList, targetList) {
        const athleteIndex = sourceList.findIndex((athlete) => athlete.id === athleteId);
        if (athleteIndex !== -1) {
            const removedAthletes = sourceList.splice(athleteIndex, 1);
            targetList.push(removedAthletes[0]);
        }
        else
            throw new Error(`Спортсмена не знайдено!`);
    }
    function clickHandler(event) {
        const targetEl = event.target;
        if (targetEl instanceof HTMLElement) {
            const button = targetEl.closest('.athletes__button');
            if (button instanceof HTMLButtonElement) {
                const actionName = button.dataset.action;
                const liEl = button.closest('.athletes__item');
                const athleteId = Number(liEl.dataset.id);
                const sourceList = actionName === 'select' ? allAthletes : selectedAthletes;
                const targetList = actionName === 'remove' ? allAthletes : selectedAthletes;
                moveAthlete(athleteId, sourceList, targetList);
                rerenderLists(container, allAthletes, selectedAthletes);
            }
        }
    }
    const container = document.querySelector('.athletes-container');
    rerenderLists(container, allAthletes, selectedAthletes);
    container.addEventListener('click', clickHandler);
}
