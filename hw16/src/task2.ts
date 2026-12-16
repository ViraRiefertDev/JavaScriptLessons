//Задача 2. Створити клас Money для роботи з грошовими сумами.
// Сума повинна зберігатися у вигляді доларового еквіваленту.
// Реалізувати методи додавання/вилучення грошової маси, вказуючи необхідну суму у гривнях,
// та визначення курсу долара, при якому сума у гривнях збільшиться на 100.
// Курс долара зберігати в окремому полі.

if (confirm('Почати тестування?')) {
  class Money {
    #balanceInUsd: number = 0
    #exchangeRate: number = 0
    constructor(initBalanceInUah: number, initExchangeRate: number) {
      this.#initExchangeRate = initExchangeRate
      this.#initBalanceInUsd = initBalanceInUah
    }

    set #initBalanceInUsd(initBalanceInUah: number) {
      if (initBalanceInUah < 0) throw Error(`Баланс не може бути від'емним числом!`)
      this.#balanceInUsd = this.#convertUahToUsd(initBalanceInUah)
    }
    get balanceInUah(): number {
      return this.#convertUsdToUah(this.#balanceInUsd)
    }
    set #initExchangeRate(initExchangeRate: number) {
      if (initExchangeRate <= 0) throw Error(`Курс долара повинен бути > 0!`)
      this.#exchangeRate = initExchangeRate
    }
    get exchangeRate(): number {
      return this.#exchangeRate
    }
    #convertUahToUsd(amountInUah: number): number {
      return amountInUah / this.#exchangeRate
    }
    #convertUsdToUah(amountInUsd: number): number {
      return amountInUsd * this.#exchangeRate
    }
    deposit(amountInUah: number): void {
      if (amountInUah <= 0) throw Error(`Кількість грошей повинна бути додатнім числом!`)
      this.#balanceInUsd += this.#convertUahToUsd(amountInUah)
    }
    withdraw(amountInUah: number): void {
      if (amountInUah <= 0) throw Error(`Кількість знімаємих грошей повинна бути додатнім числом!`)
      const newBalance = this.#balanceInUsd - this.#convertUahToUsd(amountInUah)
      if (newBalance < 0)
        throw new Error(`Недостатньо грошей на балансі. Ваш баланс ${this.balanceInUah.toFixed(2)}`)
      this.#balanceInUsd = newBalance
    }
    getRequiredExchangeRate(): number {
      if (this.#balanceInUsd === 0) throw new Error('У вас немає грошей на балансі!')
      const targetBalanceInUah = this.#convertUsdToUah(this.#balanceInUsd) + 100
      return targetBalanceInUah / this.#balanceInUsd
    }
    toString(): string {
      return `Поточний курс долара: ${this.#exchangeRate.toFixed(2)}. Ваш баланс у доларах ${this.#balanceInUsd.toFixed(2)}. Ваш баланс у гривнях ${this.balanceInUah.toFixed(2)}`
    }
  }

  console.log('===== ТЕСТУВАННЯ MONEY =====')

  const money = new Money(4000, 40)

  console.log('\nТест 1. Створення об’єкта')
  console.log(money.toString())
  console.log('Очікується: 100 USD, 4000 UAH, курс 40')

  console.log('\nТест 2. Поповнення балансу')
  money.deposit(800)
  console.log(money.toString())
  console.log('Очікується: 120 USD, 4800 UAH')

  console.log('\nТест 3. Зняття грошей')
  money.withdraw(800)
  console.log(money.toString())
  console.log('Очікується: 100 USD, 4000 UAH')

  console.log('\nТест 4. Розрахунок необхідного курсу')
  console.log(money.getRequiredExchangeRate())
  console.log('Очікується: 41')

  console.log('\nТест 5. Перевірка незмінності курсу')
  console.log(money.exchangeRate)
  console.log('Очікується: 40')

  console.log('\nТест 6. Недостатньо грошей')
  try {
    money.withdraw(5000)
    console.error('ПОМИЛКА: виняток не виник')
  } catch (error) {
    console.log(String(error))
  }
  console.log('Баланс після помилки:', money.balanceInUah)
  console.log('Очікується: 4000')

  console.log('\nТест 7. Некоректне поповнення')
  try {
    money.deposit(-100)
    console.error('ПОМИЛКА: виняток не виник')
  } catch (error) {
    console.log(String(error))
  }

  console.log('\nТест 8. Некоректне зняття')
  try {
    money.withdraw(0)
    console.error('ПОМИЛКА: виняток не виник')
  } catch (error) {
    console.log(String(error))
  }

  console.log('\nТест 9. Некоректний початковий баланс')
  try {
    new Money(-100, 40)
    console.error('ПОМИЛКА: виняток не виник')
  } catch (error) {
    console.log(String(error))
  }

  console.log('\nТест 10. Некоректний курс')
  try {
    new Money(4000, 0)
    console.error('ПОМИЛКА: виняток не виник')
  } catch (error) {
    console.log(String(error))
  }

  console.log('\nТест 11. Зняття всього балансу')
  money.withdraw(4000)
  console.log(money.toString())
  console.log('Очікується: 0 USD, 0 UAH')

  console.log('\nТест 12. Розрахунок курсу при нульовому балансі')
  try {
    money.getRequiredExchangeRate()
    console.error('ПОМИЛКА: виняток не виник')
  } catch (error) {
    console.log(String(error))
  }

  console.log('\nТест 13. Дробовий курс та сума')
  const money2 = new Money(4150, 41.5)
  money2.deposit(20.75)
  console.log(money2.toString())
  console.log('Очікується: 100.50 USD, 4170.75 UAH')

  console.log('\nТест 14. Незалежність об’єктів')
  console.log('Перший об’єкт:', money.balanceInUah)
  console.log('Другий об’єкт:', money2.balanceInUah)
  console.log('Очікується: 0 та 4170.75')

  console.log('\n===== ТЕСТУВАННЯ ЗАВЕРШЕНО =====')
}
