const BASE_URL="https://strapi.kitek-pg.ru"
const API_URL=`${BASE_URL}/api/anime-eis?populate=*`
const API_TOKEN='d9a3caa299c38f1a62e921c78c27354bca30e12f008e07bff4ef21b3f590fe5cca4fba24951f14ffd10bf0cf0207c1a2435c5006e08823bb58671a40004816ea8e448c3c410c5c48790a37b6e738333afdcea21fc9f4b91298d40f5fe38a188b8f03e8969783306c4f5f80329ce4d5909b8704c21680c5be034a54afc3c7350b'


const statusEl = document.querySelector("#status") 
const cardEl = document.querySelector("#cards")

function createCard(item){

    const {Title, Genre, Description, releaseDate, rating, inDevelopment, Poster,} = item

    const imageUrl = Poster
        ? `${BASE_URL}${Poster.url}`
        : 'https://strapi.kitek-pg.ru/300x200?text=No+image'

    const formDate = releaseDate
        ? new Date(releaseDate).toLocaleDateString('ru-RU')
        : 'Дата не указана'

    return `<article class="card">
                    <img
                        class="card__image"
                        src="${imageUrl}"alt="${Title}"
                         />
                    <div class="card__body">
                        <h2 class="card__title">${Title}</h2>
                        <p class="card__text">${Description}</p>
                        <p class="card__date">Жанр: ${Genre}</p>
                        <p class="card__date"> Дата релиза: ${formDate}</p>
                        <div class="card__footer">
                            <span class="card__rating"> Рейтинг: ${rating}</span>
                            <span class="${inDevelopment ? 'badge--yes' : 'badge--no'}">
                            ${inDevelopment ? 'Продолжается' : 'Вышло полностью'}
                            </span>
                        </div>
                    </div>
                </article>
    `
}

async function  loadAnime() {
    try{
        statusEl.textContent = 'Загрузка...'
        const res = await fetch(API_URL, { 
        headers:{
            Authorization: `Bearer ${API_TOKEN}`,
        },
    }) 

    if (!res.ok){
        throw new Error(`Ошибка запроса: ${res.status}`)
    }

    const data = await res.json()

    console.log(data) 

    cardEl.innerHTML = data.data.map(createCard).join('')
    statusEl.textContent = ""
    } catch(error){
    console.error(error)
    statusEl.textContent= `Не удалось загрузить данные: ${error.message}`
    statusEl.classList.add('status--error')
}
}

loadAnime()
