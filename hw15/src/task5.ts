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
    boysNames: string[]
    girlsNames: string[]

    constructor(boysNames: string[], girlsNames: string[]) {
      this.boysNames = boysNames
      this.girlsNames = girlsNames
    }

    getRandomIndex(countOfElements: number): number {
      return Math.floor(Math.random() * countOfElements)
    }

    getRandomBoyName(): string {
      const randomIndex = this.getRandomIndex(this.boysNames.length)
      return this.boysNames[randomIndex]
    }
    getRandomGirlName(): string {
      const randomIndex = this.getRandomIndex(this.girlsNames.length)
      return this.girlsNames[randomIndex]
    }

    showRandomDancePaar(): void {
      const girlName = this.getRandomGirlName()
      const boyName = this.getRandomBoyName()

      document.write(`
        <p>Пара для танців: ${boyName} - ${girlName}</p>
        `)
    }
    run(): void {
      setInterval(() => this.showRandomDancePaar(), 5000)
    }
  }

  const girls: string[] = [
    'Олена',
    'Марія',
    'Софія',
    'Анна',
    'Катерина',
    'Вікторія',
    'Юлія',
    'Дарина',
  ]

  const boys: string[] = [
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
  ]
  const danceManager = new DanceManager(boys, girls)
  danceManager.run()
}
