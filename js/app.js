// Отлавливаем по признаку в скобках наш элемент

const items = document.querySelectorAll(".countdown-item > h4");
const countdownElement = document.querySelector(".countdown")

// Назначить точку отсчета
let countdownDate = new Date(2027, 04, 17, 20, 00, 00).getTime() // Год, Месяц, Число, Часы, Минуты, Секунды

function getCountdownTime() {
// Получить текущее время
  const now = new Date().getTime() 

// Найти разницу времени
  const distance = countdownDate - now

// 1 секунда = 1000 милисекунд
// 1 минута = 60 секунд
// 1 час = 60 минут
// 1 день = 24 часа
  
// Создаем переменные в милисекундах
  const oneDay = 24 * 60 * 60 * 1000
  const oneHour = 60 * 60 * 1000
  const oneMinute = 60 * 1000
  const oneSecond = 1000

// Подсчет для дней, часов, минут и секунд
  let days = Math.floor(distance / oneDay)
  let hours = Math.floor((distance % oneDay) / oneHour)
  let minutes =  Math.floor((distance % oneHour) / oneMinute) 
  let seconds = Math.floor((distance % oneMinute) / oneSecond)

  const values = [days, hours, minutes, seconds]

// Добавляем значение перменных на страницу 
  items.forEach(function(item, index) {
    item.textContent = (values[index])
  })

  if (distance < 0) {
    clearInterval(countdown)
    countdownElement.innerHTML = "<h4 class='expired'>Время вышло</h4>"
  }

}

// Обновление счетчика каждую секунду
const countdown = setInterval(getCountdownTime, 1000)

// Инициализация текущего времени
getCountdownTime()
