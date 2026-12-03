"use strict";
// Задача 1. Генерація всіх підмножин:
// Реалізуйте рекурсивну функцію, яка генерує всі можливі підмножини заданого масиву.
// Наприклад, для масиву [1, 2, 3] можливі підмножини:
// [], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3].
if (confirm('Почати тестування?')) {
    //Варіант 1
    // function generateAllSubsets(
    //   sourceArray: number[],
    //   currentIndex: number = 0,
    //   currentSubset: number[] = [],
    //   allSubsets: number[][] = [],
    // ): number[][] {
    //   if (sourceArray.length === currentIndex) {
    //     allSubsets.push(currentSubset)
    //   } else {
    //     generateAllSubsets(sourceArray, currentIndex + 1, currentSubset, allSubsets)
    //     generateAllSubsets(
    //       sourceArray,
    //       currentIndex + 1,
    //       [...currentSubset, sourceArray[currentIndex]],
    //       allSubsets,
    //     )
    //   }
    //   return allSubsets
    // }
    //Варіант 2
    function generateAllSubsets(sourceArray, currentIndex = 0, currentSubset = []) {
        if (sourceArray.length === currentIndex) {
            return [currentSubset];
        }
        else {
            const subsetsWithoutElement = generateAllSubsets(sourceArray, currentIndex + 1, currentSubset);
            const subsetsWithElement = generateAllSubsets(sourceArray, currentIndex + 1, [
                ...currentSubset,
                sourceArray[currentIndex],
            ]);
            return [...subsetsWithElement, ...subsetsWithoutElement];
        }
    }
    const sourceArray = [1, 2, 3, 4];
    const allSubsets = generateAllSubsets(sourceArray);
    allSubsets.sort((x, y) => x.length - y.length);
    const arrInString = allSubsets.map((row) => `[${row.join(', ')}]`).join(' ');
    document.write(arrInString);
}
