// Задача 7. Відобразити падаючий сніг. Сніжинка з’являється у верхній частині
// екрану (top =0) і з випадковою швидкістю рухається вниз
// (у setInterval викликати метод, у якому додавати крок до top).
// Як тільки сніжинка досягає нижньої частини екрану (top>maxTop)
// вона знову повинна з’явитись у верхній частині екрану (top=0).

{
  class SnowFlake {
    static readonly maxSnowFlakeWidth: number = 50
    static readonly minSnowFlakeWidth: number = 10
    static readonly minStep: number = 1
    static readonly maxStep: number = 3
    private width: number = this.generateRandomNumber(
      SnowFlake.minSnowFlakeWidth,
      SnowFlake.maxSnowFlakeWidth,
    )
    private left: number = 0
    private step: number = this.generateRandomNumber(SnowFlake.minStep, SnowFlake.maxStep)
    private snowFlakeContainer: HTMLDivElement | undefined
    constructor(
      private maxContainerWidth: number,
      private maxContainerHeight: number,
      private snowFlakeURL: string,
      private containerSelector: string,
    ) {
      this.left = this.generateRandomNumber(0, this.maxContainerWidth - this.width)
      this.render()
      setInterval(this.changePosition.bind(this), 16)
    }
    private generateRandomNumber(minNumber: number, maxNumber: number): number {
      return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber
    }
    private generateSnowFlakeHTML(): HTMLDivElement {
      const snowFlakeContainer = document.createElement('div')
      snowFlakeContainer.classList.add('snow-flake')
      snowFlakeContainer.style.width = `${this.width}px`
      snowFlakeContainer.style.left = `${this.left}px`
      snowFlakeContainer.style.top = `${-this.width}px`
      const snowflakeImg = document.createElement('img')
      snowflakeImg.src = this.snowFlakeURL
      snowFlakeContainer.append(snowflakeImg)
      this.snowFlakeContainer = snowFlakeContainer
      return snowFlakeContainer
    }
    private render(): void {
      const container = document.querySelector(this.containerSelector) as HTMLDivElement
      if (container) {
        const snowFlakeEl = this.generateSnowFlakeHTML()
        container.append(snowFlakeEl)
      }
    }
    private changePosition(): void {
      const snowFlake = this.snowFlakeContainer
      if (snowFlake) {
        const currentlyTopPosition = parseInt(snowFlake.style.top)
        if (currentlyTopPosition < this.maxContainerHeight)
          snowFlake.style.top = `${currentlyTopPosition + this.step}px`
        else snowFlake.style.top = `${-this.width}px`
      }
    }
  }

  const container = document.querySelector('.snowflake-container') as HTMLDivElement
  const containerWidth = container.offsetWidth
  const containerHeight = container.offsetHeight
  const snowFlakeURL = '../img/snow-flake.png'
  const snow1 = new SnowFlake(containerWidth, containerHeight, snowFlakeURL, '.snowflake-container')
  const countOfSnowFlakes = 20
  const intervalID = setInterval(() => {
    for (let i = 1; i < countOfSnowFlakes; i++) {
      const snow1 = new SnowFlake(
        containerWidth,
        containerHeight,
        snowFlakeURL,
        '.snowflake-container',
      )
    }
  }, 500)
  setTimeout(() => {
    clearInterval(intervalID)
  }, 5000)
}
