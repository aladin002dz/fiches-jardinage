import data from "./data.js";

const container = document.getElementById('cards-container');
const countElement = document.getElementById('plant-count');

function createCard(plant) {
    return `
        <article class="card">
            <img src="./images/${plant.image}" alt="${plant.name}" class="card-image">
            <div class="card-content">
                <div class="card-header">
                    <h2 class="card-title">${plant.name}</h2>
                    <span class="card-tag">${plant.tag}</span>
                </div>
                
                <div class="card-section golden-rule">
                    <h3>Règle d'or</h3>
                    <p>${plant.golden_rule}</p>
                </div>

                <div class="card-section">
                    <h3>Besoins</h3>
                    <p>${plant.requirements}</p>
                </div>

                <div class="card-section">
                    <h3>Entretien</h3>
                    <p>${plant.maintenance}</p>
                </div>

                <div class="card-section alert">
                    <h3>⚠️ Alerte Bobo</h3>
                    <p>${plant.alert}</p>
                </div>
            </div>
        </article>
    `;
}

function renderCards() {
    const cardsHtml = data.map(plant => createCard(plant)).join('');
    container.innerHTML = cardsHtml;
    countElement.textContent = data.length;
}

renderCards();
