//   	Магазин
// Клас із полями #stock (масив з товарами (назва, кількість)) і #revenue.
// Дозвольте продавати товар, якщо є запас.

if (confirm('Почати тестування?')) {
  type Product = {
    name: string
    amount: number
    price: number
  }

  class Storage {
    #stock: Product[] = []
    #revenue: number = 0
    constructor(initProductArr: Product[]) {
      this.#initStock = initProductArr
    }

    set #initStock(initProductArr: Product[]) {
      const initStock: Product[] = []
      initProductArr.forEach((product) => {
        if (
          !Number.isInteger(product.amount) ||
          product.amount <= 0 ||
          !Number.isFinite(product.price) ||
          product.price <= 0
        ) {
          throw new Error(`Дані у товарі з назвою ${product.name} не коректні`)
        }
        const normalizedProduct: Product = {
          name: product.name.trim().toLowerCase(),
          amount: product.amount,
          price: product.price,
        }
        initStock.push(normalizedProduct)
      })
      this.#stock = initStock
    }
    get revenue(): number {
      return this.#revenue
    }
    #getTotalPrice(productPrice: number, productAmount: number): number {
      return productPrice * productAmount
    }
    sellProduct(productName: string, productAmount: number): void {
      const product = this.#stock.find((el) => el.name === productName.trim().toLowerCase())
      if (!product) throw new Error(`Вибачайте товару ${productName} в нас немає`)
      if (productAmount <= 0) throw new Error(`Запит скасовано! Кількість товару не може бути <= 0`)
      if (!Number.isInteger(productAmount))
        throw new Error(`Запит скасовано! Кількість товару повинна бути цілим числом`)
      if (product.amount < productAmount)
        throw new Error(
          `Запит скасовано! На складі залишилось тільки ${product.amount} одиниць цього товару.`,
        )
      product.amount -= productAmount
      this.#revenue += this.#getTotalPrice(product.price, productAmount)
    }
    getAvailableProductsNames(): string {
      return this.#stock
        .filter((product) => product.amount > 0)
        .map((product) => product.name)
        .join(`\n`)
    }
    #getCountOfProducts(): number {
      return this.#stock.reduce((sum, product) => product.amount + sum, 0)
    }
    toString(): string {
      return `Кількість товарів в магазині: ${this.#getCountOfProducts()}.\n Загальна виручка: ${this.#revenue} грн.`
    }
  }
  const products: Product[] = [
    { name: 'Apple', amount: 5, price: 25 },
    { name: 'Banana', amount: 8, price: 35 },
    { name: 'Milk', amount: 1, price: 45 },
    { name: 'Bread', amount: 3, price: 32 },
    { name: 'Cheese', amount: 4, price: 120 },
    { name: 'Eggs', amount: 10, price: 7 },
    { name: 'Butter', amount: 1, price: 95 },
    { name: 'Tomato', amount: 7, price: 28 },
    { name: 'Potato', amount: 6, price: 15 },
    { name: 'Cucumber', amount: 2, price: 22 },
  ]
  try {
    const storage = new Storage(products)
    console.log(storage.getAvailableProductsNames())
    alert(storage)
    while (true) {
      const isBuyProduct = confirm(`хочете купити щось в нашому магазині?`)
      console.log(isBuyProduct)
      if (!isBuyProduct) {
        break
      }
      const productTitle = prompt(
        `${storage.getAvailableProductsNames()} Введіть назву товару:`,
        'Milk',
      )
      const productAmount = parseFloat(prompt(`Введіть кількість товару`) ?? '')
      if (productTitle && productAmount) {
        try {
          storage.sellProduct(productTitle, productAmount)
          alert(`Товар ${productTitle} успішно куплен. Дякуємо за покупку!`)
        } catch (error: any) {
          alert(error.message)
        }
      }
    }
    alert(storage)
  } catch (error: any) {
    alert(error.message)
  }
}
