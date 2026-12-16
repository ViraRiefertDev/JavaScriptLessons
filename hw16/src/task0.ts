//   	Піцерія
// Клас із полями #ingredients і #orders. Замовлення можливі, якщо є інгредієнти

if (confirm('Почати тестування?')) {
  type Order = {
    id: number
    ingredients: string[]
  }
  class Pizzeria {
    #ingredients: string[] = []
    #orders: Order[] = []
    #getNewId: () => number
    constructor(initIngredients: string[]) {
      this.#initIngredients = initIngredients
      this.#getNewId = this.#createIdFunc()
    }
    set #initIngredients(initIngredients: string[]) {
      if (initIngredients.length === 0)
        throw new Error('Масив інгрідієнтів пустий! Об"єкт не створен!')
      this.#ingredients = this.#normalizeIngredients(initIngredients)
    }
    get ingredients(): string {
      return this.#ingredients.join(`\n`)
    }
    #normalizeIngredients(ingredients: string[]): string[] {
      return ingredients.map((ingredient) => ingredient.trim().toLowerCase())
    }
    #createIdFunc(): () => number {
      let idNumber = 0
      return () => ++idNumber
    }
    #generateNewOrder(ingredients: string[]): Order {
      return {
        id: this.#getNewId(),
        ingredients: ingredients,
      }
    }
    #areAllIngredientsAvailable(ingredients: string[]): boolean {
      return ingredients.every((ingredient) => this.#ingredients.includes(ingredient))
    }
    placeOrder(ingredients: string[]): void {
      if (ingredients.length === 0) throw new Error('Нема інгредіентів')
      const normalizedIngredients = this.#normalizeIngredients(ingredients)
      if (!this.#areAllIngredientsAvailable(normalizedIngredients)) {
        throw new Error(`Замовлення не можливе, не всі інгредіенти є`)
      }
      const newOrder = this.#generateNewOrder(normalizedIngredients)
      this.#orders.push(newOrder)
    }
    toString(): string {
      return this.#orders
        .map((order) => {
          let resultString = `Замовлення №${order.id}:\n Інгрідієнти:\n `
          resultString += order.ingredients.join(`\n`)
          resultString += `\n--------------`
          return resultString
        })
        .join('\n')
    }
  }

  const ingredients: string[] = [
    'Cheese',
    'Tomato',
    'Ham',
    'Mushrooms',
    'Salami',
    'Onion',
    'Olives',
    'Pineapple',
    'Bacon',
    'Mozzarella',
  ]

  const pizzeria = new Pizzeria(ingredients)

  console.log('===== ПОЧАТОК ТЕСТУВАННЯ =====')

  // TEST-01 — Створення піцерії
  console.log('TEST-01: Доступні інгредієнти')
  console.log(pizzeria.ingredients)

  // TEST-02 — Коректне замовлення
  console.log('TEST-02: Коректне замовлення')

  try {
    pizzeria.placeOrder(['Cheese', 'Tomato', 'Ham'])
    console.log('Замовлення успішно створено')
  } catch (error: any) {
    console.error(error.message)
  }

  // TEST-03 — Нормалізація інгредієнтів
  console.log('TEST-03: Нормалізація інгредієнтів')

  try {
    pizzeria.placeOrder(['  CHEESE  ', 'tOmAtO', ' OLIVES'])
    console.log('Замовлення успішно створено')
  } catch (error: any) {
    console.error(error.message)
  }

  // TEST-04 — Недоступний інгредієнт
  console.log('TEST-04: Недоступний інгредієнт')

  try {
    pizzeria.placeOrder(['Cheese', 'Banana'])
    console.error('ПОМИЛКА: Замовлення не повинно бути створено')
  } catch (error: any) {
    console.log('Очікувана помилка:', error.message)
  }

  // TEST-05 — Порожнє замовлення
  console.log('TEST-05: Порожнє замовлення')

  try {
    pizzeria.placeOrder([])
    console.error('ПОМИЛКА: Замовлення не повинно бути створено')
  } catch (error: any) {
    console.log('Очікувана помилка:', error.message)
  }

  // TEST-06 — Генерація ID після невдалих замовлень
  console.log('TEST-06: Генерація ID')

  try {
    pizzeria.placeOrder(['Salami', 'Mozzarella'])
    console.log('Замовлення успішно створено')
    console.log('Очікуваний ID замовлення: 3')
  } catch (error: any) {
    console.error(error.message)
  }

  // TEST-07 — Захист початкового масиву інгредієнтів
  console.log('TEST-07: Захист інкапсуляції інгредієнтів')

  ingredients.push('Banana')
  ingredients[0] = 'Apple'

  console.log('Змінений зовнішній масив:', ingredients)
  console.log('Інгредієнти піцерії:')
  console.log(pizzeria.ingredients)

  console.log('Очікування: banana та apple відсутні, cheese залишився')

  // TEST-08 — Захист масиву інгредієнтів замовлення
  console.log('TEST-08: Захист інкапсуляції замовлення')

  const orderIngredients = ['Bacon', 'Onion']

  try {
    pizzeria.placeOrder(orderIngredients)

    orderIngredients.push('Banana')
    orderIngredients[0] = 'Apple'

    console.log('Змінений зовнішній масив:', orderIngredients)
    console.log('Очікування: замовлення №4 містить bacon та onion')
  } catch (error: any) {
    console.error(error.message)
  }

  // TEST-09 — Незалежність екземплярів класу
  console.log('TEST-09: Незалежність екземплярів')

  const secondPizzeria = new Pizzeria(['Cheese', 'Tomato'])

  try {
    secondPizzeria.placeOrder(['Cheese', 'Tomato'])

    console.log('Замовлення другої піцерії:')
    console.log(secondPizzeria.toString())
    console.log('Очікуваний ID: 1')
  } catch (error: any) {
    console.error(error.message)
  }

  // TEST-10 — Створення піцерії без інгредієнтів
  console.log('TEST-10: Створення піцерії без інгредієнтів')

  try {
    const emptyPizzeria = new Pizzeria([])
    console.error('ПОМИЛКА: Піцерія не повинна бути створена')
  } catch (error: any) {
    console.log('Очікувана помилка:', error.message)
  }

  // TEST-11 — Виведення всіх замовлень
  console.log('TEST-11: Історія замовлень')
  console.log(pizzeria.toString())
  alert(pizzeria)

  console.log('===== КІНЕЦЬ ТЕСТУВАННЯ =====')
}
