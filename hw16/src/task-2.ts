//   	Наплічник
// Клас із полями #weight і #items. Дозвольте додавати предмети, якщо вага не перевищує 10 кг.

if (confirm('Почати тестування?')) {
  type Item = {
    title: string
    weight: number
  }
  class Backpack {
    #weight: number = 0
    #items: Item[] = []
    #maxWeight: number = 0

    constructor(initMaxWeight: number) {
      this.#initMaxWeight = initMaxWeight
    }

    set #initMaxWeight(newMaxWeight: number) {
      if (!Number.isFinite(newMaxWeight)) {
        throw new Error('Максимальна вага наплічника повинна бути скінченним числом')
      }
      if (newMaxWeight <= 0) {
        throw new Error('Вага наплічника повинна бути більше 0')
      }
      this.#maxWeight = newMaxWeight
    }

    getRemainingWeight(): number {
      return this.#maxWeight - this.#weight
    }
    addItem(item: Item): void {
      if (!Number.isFinite(item.weight)) {
        throw new Error(`Предмет не додан у наплічник. Вага предмета повинна бути числом`)
      }
      if (item.weight <= 0) {
        throw new Error(`Предмет не додан у наплічник. Вага предмета не може бути <= 0`)
      }
      if (item.weight > this.getRemainingWeight()) {
        throw new Error(
          `Предмет не додан у наплічник. Перевищення ваги. Можно додати предмет вагою не більше ${this.getRemainingWeight()}`,
        )
      }
      this.#items.push({ ...item })
      this.#weight += item.weight
    }
    toString(): string {
      let stringMessage = `Максимальна вага наплічника ${this.#maxWeight}\n`
      if (this.#items.length === 0) {
        stringMessage += 'Наплічник пустий...'
      } else {
        stringMessage += this.#items.map((item) => `${item.title}: ${item.weight}kg`).join(`\n`)

        stringMessage += `\n-------\n Ще доступно: ${this.getRemainingWeight()} кг.`
      }
      return stringMessage
    }
  }

  const maxWeight = parseInt(prompt(`Введіть максимальну вагу наплічника`, '10') ?? '10')
  try {
    const backpack = new Backpack(maxWeight)
    alert(backpack)
    while (backpack.getRemainingWeight() > 0) {
      const isAddItem = confirm(
        `хочете додати предмет у наплічник? Залишилось ${backpack.getRemainingWeight()}kg. `,
      )
      if (!isAddItem) {
        break
      } else {
        const title = prompt('Введіть назву предмета:') ?? 'noName'
        const weight = parseInt(prompt(`Введіть вагу предмету: `, '1') ?? '1')
        const item: Item = {
          title,
          weight,
        }
        try {
          backpack.addItem(item)
        } catch (error: any) {
          alert(`Предмет НЕ додан! ${error.message}`)
        }
      }
    }
    alert(backpack)
  } catch (error: any) {
    alert(`У створенні наплічника Відмовлено: ${error.message}`)
  }
}
