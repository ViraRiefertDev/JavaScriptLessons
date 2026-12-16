// Задача 3. Об’єкт “Фірма” (використати члени-класи)
//* поля
// назва фірми;
// дата заснування (рік, місяць);
// послуги (назва послуги, вартість, термін виконання);
// адреси філіалів (країна, місто, вулиця, номер будинку);
//* методи
// визначення кількості років існування фірми;
// виведення всіх філіалів фірми у вказаному місті;
// виведення на екран послуг, що можуть бути виконані за вказану суму грошей та вказаний термін часу;

if (confirm('Почати тестування?')) {
  type DateData = {
    year: number
    month: number
  }
  type ServiceData = {
    name: string
    price: number
    durationInDays: number
  }
  type AddressData = {
    country: string
    city: string
    street: string
    houseNumber: string
  }
  type FirmaData = {
    name: string
    foundationDate: DateData
    services: ServiceData[]
    filialAddresses: AddressData[]
  }

  class FoundationDate {
    #year: number = 0
    #month: number = 0
    #minYear = 1800
    constructor(foundationDate: DateData) {
      this.#date = foundationDate
    }
    set #date({ year, month }: DateData) {
      const { year: currentYear, month: currentMonth } = this.#getCurrentDate()
      if (!Number.isInteger(month) || month < 1 || month > 12)
        throw new Error(`Місяць повинен бути цілим числом від 1 до 12!`)
      if (!Number.isInteger(year) || year < this.#minYear || year > currentYear)
        throw new Error(`Рік повинен бути цілим числом від ${this.#minYear} до ${currentYear}`)
      if (year === currentYear) {
        if (month > currentMonth)
          throw new Error(
            `Дата Заснування фірми не може бути у майбутньому. Зараз ${currentMonth}.${currentYear}`,
          )
      }
      this.#month = month
      this.#year = year
    }
    get year(): number {
      return this.#year
    }
    get month(): number {
      return this.#month
    }
    #getCurrentDate(): DateData {
      const currentDate = new Date()
      const year = currentDate.getFullYear()
      const month = currentDate.getMonth() + 1
      return { year, month }
    }
    getYearsOfExistence(): number {
      const { year: currentYear, month: currentMonth } = this.#getCurrentDate()
      let yearsOfExistence = currentYear - this.year
      if (currentMonth < this.month) yearsOfExistence -= 1
      return yearsOfExistence
    }
    toString(): string {
      return `Дата заснування фірми: ${this.#month}.${this.year}`
    }
  }
  class Service {
    public name: string
    #price: number = 0
    #durationInDays: number = 0
    constructor({ name, price, durationInDays }: ServiceData) {
      this.name = name
      this.price = price
      this.durationInDays = durationInDays
    }
    set price(initPrice: number) {
      if (initPrice < 0) throw new Error('Ціна послуги не може бути < 0')
      this.#price = initPrice
    }
    get price(): number {
      return this.#price
    }
    set durationInDays(initDurationInDays: number) {
      if (!Number.isInteger(initDurationInDays) || initDurationInDays <= 0)
        throw new Error(`Термнін виконання має бути додатнім  і цілим числом`)
      this.#durationInDays = initDurationInDays
    }
    get durationInDays(): number {
      return this.#durationInDays
    }
    toString(): string {
      return `Послуга: ${this.name} - Вартість послуги: ${this.price} - термін виконання: ${this.durationInDays}`
    }
  }
  class FilialAddress {
    public country: string
    public city: string
    public street: string
    public houseNumber: string
    constructor({ country, city, street, houseNumber }: AddressData) {
      this.country = country
      this.city = city
      this.street = street
      this.houseNumber = houseNumber
    }
    toString(): string {
      return `Адреса філіалу: ${this.street} ${this.houseNumber}. ${this.city} - ${this.country}`
    }
  }
  class Firma {
    public name: string
    private foundationDate: FoundationDate
    private services: Service[]
    private branches: FilialAddress[]

    constructor(initData: FirmaData) {
      this.name = initData.name
      this.foundationDate = new FoundationDate(initData.foundationDate)
      this.services = initData.services.map((service) => new Service(service))
      this.branches = initData.filialAddresses.map((address) => new FilialAddress(address))
    }
    getYearsOfExistence(): number {
      return this.foundationDate.getYearsOfExistence()
    }
    getBranchesByCity(city: string): FilialAddress[] {
      return this.branches
        .filter((branch) => branch.city.toLowerCase() === city.toLowerCase())
        .map((branch) => new FilialAddress(branch))
    }
    getAvailableServices(maxBudget: number, maxDurationDays: number): Service[] {
      return this.services
        .filter(
          (service) => service.price <= maxBudget && service.durationInDays <= maxDurationDays,
        )
        .map((service) => new Service(service))
    }
  }

  // ========================================
  // ТЕСТОВІ ДАНІ
  // ========================================

  const today = new Date()
  const currentYear = today.getFullYear()
  const currentMonth = today.getMonth() + 1

  const firmaData: FirmaData = {
    name: 'Digital Solutions',
    foundationDate: {
      year: currentYear - 10,
      month: currentMonth,
    },
    services: [
      {
        name: 'Consultation',
        price: 100,
        durationInDays: 1,
      },
      {
        name: 'Web Design',
        price: 500,
        durationInDays: 5,
      },
      {
        name: 'Frontend Development',
        price: 1000,
        durationInDays: 10,
      },
      {
        name: 'SEO',
        price: 300,
        durationInDays: 7,
      },
      {
        name: 'Logo Design',
        price: 200,
        durationInDays: 3,
      },
    ],
    filialAddresses: [
      {
        country: 'Germany',
        city: 'Köln',
        street: 'Hauptstraße',
        houseNumber: '12',
      },
      {
        country: 'Germany',
        city: 'Köln',
        street: 'Bahnhofstraße',
        houseNumber: '25A',
      },
      {
        country: 'Germany',
        city: 'Berlin',
        street: 'Alexanderplatz',
        houseNumber: '5',
      },
      {
        country: 'Ukraine',
        city: 'Kyiv',
        street: 'Khreshchatyk',
        houseNumber: '10',
      },
    ],
  }

  const firma = new Firma(firmaData)

  // ========================================
  // ТЕСТ 01 — Створення фірми
  // ========================================

  console.group('ТЕСТ 01 — Створення фірми')

  console.log('Очікуваний результат: Digital Solutions')
  console.log('Фактичний результат:', firma.name)

  console.log('Очікуваний результат: екземпляр Firma — true')
  console.log('Фактичний результат:', firma instanceof Firma)

  console.groupEnd()

  // ========================================
  // ТЕСТ 02 — Кількість років існування
  // ========================================

  console.group('ТЕСТ 02 — Кількість років існування')

  console.log('Очікуваний результат: 10')
  console.log('Фактичний результат:', firma.getYearsOfExistence())

  console.groupEnd()

  // ========================================
  // ТЕСТ 03 — Перевірка віку за іншою датою заснування
  // ========================================

  console.group('ТЕСТ 03 — Перевірка віку за іншою датою заснування')

  const beforeAnniversary = new FoundationDate({
    year: currentMonth === 12 ? currentYear - 4 : currentYear - 5,
    month: currentMonth === 12 ? 1 : currentMonth + 1,
  })

  console.log('Очікуваний результат: 4')
  console.log('Фактичний результат:', beforeAnniversary.getYearsOfExistence())

  console.groupEnd()

  // ========================================
  // ТЕСТ 04 — Нещодавно заснована фірма
  // ========================================

  console.group('ТЕСТ 04 — Нещодавно заснована фірма')

  const newFirma = new Firma({
    ...firmaData,
    foundationDate: {
      year: currentYear,
      month: currentMonth,
    },
  })

  console.log('Очікуваний результат: 0')
  console.log('Фактичний результат:', newFirma.getYearsOfExistence())

  console.groupEnd()

  // ========================================
  // ТЕСТ 05 — Пошук філіалів за містом
  // ========================================

  console.group('ТЕСТ 05 — Пошук філіалів за містом')

  const koelnBranches = firma.getBranchesByCity('Köln')

  console.log('Очікуваний результат: 2 філії')
  console.log('Фактичний результат:', koelnBranches.length)

  console.log('Очікуваний результат: Hauptstraße, Bahnhofstraße')
  koelnBranches.forEach((branch) => {
    console.log(branch.toString())
  })

  console.groupEnd()

  // ========================================
  // ТЕСТ 06 — Пошук без урахування регістру
  // ========================================

  console.group('ТЕСТ 06 — Пошук без урахування регістру')

  console.log('Очікуваний результат: 2')
  console.log('Фактичний результат:', firma.getBranchesByCity('KÖLN').length)

  console.log('Очікуваний результат: 2')
  console.log('Фактичний результат:', firma.getBranchesByCity('köln').length)

  console.groupEnd()

  // ========================================
  // ТЕСТ 07 — Місто не знайдено
  // ========================================

  console.group('ТЕСТ 07 — Місто не знайдено')

  console.log('Очікуваний результат: []')
  console.log('Фактичний результат:', firma.getBranchesByCity('Paris'))

  console.groupEnd()

  // ========================================
  // ТЕСТ 08 — Послуги за бюджетом і терміном виконання
  // ========================================

  console.group('ТЕСТ 08 — Послуги за бюджетом і терміном виконання')

  const availableServices = firma.getAvailableServices(500, 5)

  console.log('Очікуваний результат: 3 послуги')
  console.log('Фактичний результат:', availableServices.length)

  console.log('Очікуваний результат: Consultation, Web Design, Logo Design')

  availableServices.forEach((service) => {
    console.log(service.toString())
  })

  console.groupEnd()

  // ========================================
  // ТЕСТ 09 — Граничні значення
  // ========================================

  console.group('ТЕСТ 09 — Граничні значення')

  const boundaryServices = firma.getAvailableServices(100, 1)

  console.log('Очікуваний результат: 1 послуга')
  console.log('Фактичний результат:', boundaryServices.length)

  console.log('Очікуваний результат: Consultation')
  console.log('Фактичний результат:', boundaryServices[0]?.name)

  console.groupEnd()

  // ========================================
  // ТЕСТ 10 — Одночасне виконання обох умов
  // ========================================

  console.group('ТЕСТ 10 — Одночасне виконання обох умов')

  const limitedServices = firma.getAvailableServices(300, 5)

  console.log('Очікуваний результат: Consultation, Logo Design')
  console.log(
    'Фактичний результат:',
    limitedServices.map((service) => service.name),
  )

  console.groupEnd()

  // ========================================
  // ТЕСТ 11 — Відсутність відповідних послуг
  // ========================================

  console.group('ТЕСТ 11 — Відсутність відповідних послуг')

  console.log('Очікуваний результат: []')
  console.log('Фактичний результат:', firma.getAvailableServices(50, 1))

  console.groupEnd()

  // ========================================
  // ТЕСТ 12 — Перевірка типів повернених екземплярів
  // ========================================

  console.group('ТЕСТ 12 — Перевірка типів повернених екземплярів')

  console.log('Очікуваний результат: true')
  console.log(
    'Фактичний результат:',
    firma.getBranchesByCity('Köln').every((branch) => branch instanceof FilialAddress),
  )

  console.log('Очікуваний результат: true')
  console.log(
    'Фактичний результат:',
    firma.getAvailableServices(500, 5).every((service) => service instanceof Service),
  )

  console.groupEnd()

  // ========================================
  // ТЕСТ 13 — Незалежність копій філіалів
  // ========================================

  console.group('ТЕСТ 13 — Незалежність копій філіалів')

  const copiedBranches = firma.getBranchesByCity('Köln')

  copiedBranches[0].city = 'Paris'
  copiedBranches[0].street = 'Changed Street'

  console.log('Очікуваний результат: Köln')
  console.log('Фактичний результат:', firma.getBranchesByCity('Köln')[0].city)

  console.log('Очікуваний результат: Hauptstraße')
  console.log('Фактичний результат:', firma.getBranchesByCity('Köln')[0].street)

  console.groupEnd()

  // ========================================
  // ТЕСТ 14 — Незалежність копій послуг
  // ========================================

  console.group('ТЕСТ 14 — Незалежність копій послуг')

  const copiedServices = firma.getAvailableServices(500, 5)

  copiedServices[0].name = 'Changed Service'
  copiedServices[0].price = 9999
  copiedServices[0].durationInDays = 100

  const originalService = firma.getAvailableServices(500, 5)[0]

  console.log('Очікуваний результат: Consultation')
  console.log('Фактичний результат:', originalService.name)

  console.log('Очікуваний результат: 100')
  console.log('Фактичний результат:', originalService.price)

  console.log('Очікуваний результат: 1')
  console.log('Фактичний результат:', originalService.durationInDays)

  console.groupEnd()

  // ========================================
  // ТЕСТ 15 — Незалежність повернених масивів
  // ========================================

  console.group('ТЕСТ 15 — Незалежність повернених масивів')

  const branchesArray = firma.getBranchesByCity('Köln')
  const servicesArray = firma.getAvailableServices(500, 5)

  branchesArray.length = 0
  servicesArray.length = 0

  console.log('Очікуваний результат: 2 філії')
  console.log('Фактичний результат:', firma.getBranchesByCity('Köln').length)

  console.log('Очікуваний результат: 3 послуги')
  console.log('Фактичний результат:', firma.getAvailableServices(500, 5).length)

  console.groupEnd()

  // ========================================
  // ТЕСТ 16 — Незалежність від початкових даних
  // ========================================

  console.group('ТЕСТ 16 — Незалежність від початкових даних')

  firmaData.name = 'Changed Firma'
  firmaData.foundationDate.year = currentYear
  firmaData.services[0].name = 'Changed Consultation'
  firmaData.services[0].price = 9999
  firmaData.filialAddresses[0].city = 'Paris'

  console.log('Очікуваний результат: Digital Solutions')
  console.log('Фактичний результат:', firma.name)

  console.log('Очікуваний результат: 10')
  console.log('Фактичний результат:', firma.getYearsOfExistence())

  console.log('Очікуваний результат: Consultation')
  console.log('Фактичний результат:', firma.getAvailableServices(500, 5)[0].name)

  console.log('Очікуваний результат: 100')
  console.log('Фактичний результат:', firma.getAvailableServices(500, 5)[0].price)

  console.log('Очікуваний результат: 2 філії в Köln')
  console.log('Фактичний результат:', firma.getBranchesByCity('Köln').length)

  console.groupEnd()

  // ========================================
  // ТЕСТ 17 — Некоректна дата заснування
  // ========================================

  console.group('ТЕСТ 17 — Некоректна дата заснування')

  const invalidDates: DateData[] = [
    { year: 2020, month: 0 },
    { year: 2020, month: 13 },
    { year: 2020, month: 1.5 },
    { year: 1799, month: 1 },
    { year: 2020.5, month: 1 },
    { year: currentYear + 1, month: 1 },
  ]

  invalidDates.forEach((date) => {
    try {
      new FoundationDate(date)
      console.error('ТЕСТ НЕ ПРОЙДЕНО: очікувалася помилка', date)
    } catch (error) {
      console.log('Очікувана помилка:', error)
    }
  })

  console.groupEnd()

  // ========================================
  // ТЕСТ 18 — Некоректна вартість послуги
  // ========================================

  console.group('ТЕСТ 18 — Некоректна вартість послуги')

  try {
    new Service({
      name: 'Invalid Service',
      price: -100,
      durationInDays: 5,
    })

    console.error('ТЕСТ НЕ ПРОЙДЕНО: очікувалася помилка')
  } catch (error) {
    console.log('Очікувана помилка:', error)
  }

  const freeService = new Service({
    name: 'Free Consultation',
    price: 0,
    durationInDays: 1,
  })

  console.log('Очікуваний результат: 0')
  console.log('Фактичний результат:', freeService.price)

  console.groupEnd()

  // ========================================
  // ТЕСТ 19 — Некоректний термін виконання
  // ========================================

  console.group('ТЕСТ 19 — Некоректний термін виконання')

  const invalidDurations = [-1, 0, 2.5]

  invalidDurations.forEach((duration) => {
    try {
      new Service({
        name: 'Invalid Service',
        price: 100,
        durationInDays: duration,
      })

      console.error('ТЕСТ НЕ ПРОЙДЕНО: очікувалася помилка')
    } catch (error) {
      console.log('Очікувана помилка:', error)
    }
  })

  console.groupEnd()

  // ========================================
  // ТЕСТ 20 — Порожні масиви послуг і філіалів
  // ========================================

  console.group('ТЕСТ 20 — Порожні масиви послуг і філіалів')

  const emptyFirma = new Firma({
    name: 'Empty Firma',
    foundationDate: {
      year: currentYear,
      month: currentMonth,
    },
    services: [],
    filialAddresses: [],
  })

  console.log('Очікуваний результат: 0 років')
  console.log('Фактичний результат:', emptyFirma.getYearsOfExistence())

  console.log('Очікуваний результат: []')
  console.log('Фактичний результат:', emptyFirma.getBranchesByCity('Köln'))

  console.log('Очікуваний результат: []')
  console.log('Фактичний результат:', emptyFirma.getAvailableServices(1000, 10))

  console.groupEnd()

  console.log('========== ТЕСТУВАННЯ ЗАВЕРШЕНО ==========')
}
