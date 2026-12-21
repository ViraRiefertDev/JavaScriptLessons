//Задача 4. Наперед задано у скрипті масив зі списком бажань.
// Після завантаження сторінки випадковим чином вибираються
// 3 і відображаються у окремих div (їх треба створити і додати
// на сторінку)

{
  const countOfWishes = 3

  function getRandomNumber(minNumber: number, maxNumber: number): number {
    return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber
  }
  function getUniqueRandomIndices(count: number, arrayLength: number): number[] {
    if (count > arrayLength) throw new Error('count не може бути більше ніж arrayLengths')
    const indices: number[] = Array.from({ length: count })
    indices.forEach((_, index, refArr) => {
      let randomNumber: number
      do {
        randomNumber = getRandomNumber(0, arrayLength - 1)
      } while (indices.includes(randomNumber))
      refArr[index] = randomNumber
    })
    return indices
  }
  function addNewWish(wishMessage: string): void {
    const wishListContainer = document.querySelector('.wish-list') as HTMLDivElement
    const divEl = document.createElement('div')
    divEl.classList.add('wish-item')
    divEl.innerText = wishMessage
    wishListContainer.append(divEl)
  }
  const wishList = [
    'Подорожувати світом',
    'Вивчити англійську мову',
    'Купити будинок біля моря',
    'Навчитися грати на гітарі',
    'Побачити північне сяйво',
    'Відвідати Японію',
    'Створити власний бізнес',
    'Стрибнути з парашутом',
    'Написати власну книгу',
    'Навчитися малювати',
    'Покататися на повітряній кулі',
    'Знайти роботу мрії',
  ]

  try {
    const wishesIndexArr = getUniqueRandomIndices(countOfWishes, wishList.length)
    wishesIndexArr.forEach((wishIndex) => {
      const wishMessage = wishList[wishIndex]
      addNewWish(wishMessage)
    })
  } catch (error: any) {
    console.error(error.message)
  }
}
