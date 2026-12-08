let template = `
  <div class="col">
    <div class="card">
      <img src="assets/heart-fill.svg" class="heart">
      <img src="assets/pikachu.png" class="avatar card-img-top">
      <div class="card-body">
        <h5 class="card-title">Пикачу</h5>
        <p class="card-text">Информация про пикачу</p>
      </div>
    </div>
  </div>
`;

let pokemonContainer = document.querySelector(`.pokemon-container`);

// объявление объекта
// let pokemon = {
//   name: 'Пикачу',
//   img: 'pikachu',
//   description: 'Спокойный и добрый. Использует электричество, удары хвоста и укусы острых зубов',
// };

let pokemons = [
  {
    name: "Пикачу",
    img: "pikachu",
    description: `Спокойный и добрый. Использует электричество, удары хвоста и укусы острых зубов.`,
  },

  {
    name: "Бульбазавр",
    img: "bullbasaur",
    description: `Самый спокойный и миролюбивый покемон, может быть лидером и заботиться о других.`,
  },

  {
    name: "Джигглипафф",
    img: "jigglypuff",
    description: `Очаровательное существо, но если его обидеть, то надувает щёки, злится и даёт сдачи. Очень злопамятный!`,
  },

  {
    name: "Мяут",
    img: "meowth",
    description: `Задиристый и наглый покемон. Гуляет по ночам и ворует блестящие предметы и монетки.`,
  },

  {
    img: "psyduck",
    name: "Псайдак",
    description: `Добрый и наивный, прожорливый, глуповатый. После сильной головной боли создаёт мощную психическую атаку.`,
  },
];

// объявление функции
function renderItem(item) {
  for (let i = 0; i < item.length; i++) {
    let pokemon = item[i];
    pokemonContainer.innerHTML += `
    <div class="col">
      <div class="card">
        <img src="assets/heart-fill.svg" class="heart">
        <img src="assets/${pokemon.img}.png" class="avatar card-img-top">
        <div class="card-body">
          <h5 class="card-title">${pokemon.name}</h5>
          <p class="card-text">${pokemon.description}</p>
        </div>
      </div>
    </div>
  `;
  }
}

// не забудь вызвать функцию и сказать ей,
// какого покемона надо нарисовать
renderItem(pokemons);

function onClick(evt) {
  let item = evt.target.closest('.card');
  item.classList.toggle('like')
}

pokemonContainer.addEventListener('click', onClick);