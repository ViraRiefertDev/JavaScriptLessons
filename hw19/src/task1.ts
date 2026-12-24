//  Дано 10 рядків тексту «Hello!» у окремих div. При кліку на якийсь із них усі наступні повинні бути зафарбовані у червоний колір.

{
  function clickHandler(event: Event) {
    const el = event.target as HTMLDivElement
    if (el.classList.contains('element')) {
      const allElements = (event.currentTarget as HTMLDivElement)
        .children as HTMLCollectionOf<HTMLDivElement>

      for (const element of allElements) {
        element.style.color = 'black'
      }

      let nextEl = el.nextElementSibling as HTMLDivElement | null

      while (nextEl && nextEl.classList.contains('element')) {
        nextEl.style.color = 'red'
        nextEl = nextEl.nextElementSibling as HTMLDivElement | null
      }
    }
  }
  const divsContainer = document.querySelector('.container')
  divsContainer?.addEventListener('click', clickHandler)
}
