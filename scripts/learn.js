import { createHeaderFooter } from "./header-footer.mjs";
import flashCards from "../data/flash-cards.json" with {type: 'json'};
createHeaderFooter();

console.log(flashCards);



const fCards = document.querySelectorAll('.flipCard');
const shuffleBttn = document.getElementById('shuffleCrds');

function shuffleCards(array) {
    const shuffledCards = [...array];
    for (let i = shuffledCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledCards[i], shuffledCards[j]] = [shuffledCards[j], shuffledCards[i]];
    }
    return shuffledCards;
}

function fillCards() {
    const randomizedCards = shuffleCards(flashCards);

    fCards.forEach((fCard, index) => {
        const item = randomizedCards[index];
        if (!item) return;

        const front = fCard.querySelector('.cardFront');
        const back = fCard.querySelector('.cardBack');
        const inside = fCard.querySelector('.fCardInside');

        inside.classList.remove('flipped');

        setTimeout(() => {
            front.innerHTML = `<p>${item.question}</p>`;
            back.innerHTML = `<p>${item.answer}</p>`;
        }, 200);
    });

    
}

fCards.forEach(fCard => {
    const inside = fCard.querySelector('.fCardInside');
    fCard.addEventListener('click', () => {
        inside.classList.toggle('flipped');
    });
});

shuffleBttn.addEventListener('click', fillCards);

fillCards();
