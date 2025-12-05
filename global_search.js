document.addEventListener('DOMContentLoaded', async () => {
    const searchInput = document.getElementById('main-search-input');
    const faqContainer = document.querySelector('.faq-dropdown-container');
    const resultsList = document.getElementById('faq-results-list'); // Assurez-vous d'avoir cette div dans index.html ou utilisez faqContainer

    // Configuration des pages à scanner
    const pagesToScan = [
        { url: 'ordi_home.html', category: 'Ordinateur' },
        { url: 'phone_home.html', category: 'Téléphone' },
        { url: 'electro_home.html', category: 'Électroménager' }
    ];

    let allQuestions = [];

    // --- 1. CHARGEMENT ET ANALYSE DES PAGES ---
    async function loadExternalQuestions() {
        try {
            for (const page of pagesToScan) {
                const response = await fetch(page.url);
                if (!response.ok) continue;

                const htmlText = await response.text();
                const parser = new DOMParser();
                const doc = parser.parseFromString(htmlText, 'text/html');

                // On cible CHAQUE carte de question pour extraire les infos précises
                const cards = doc.querySelectorAll('.question-card');

                cards.forEach(card => {
                    const titleElement = card.querySelector('h2');
                    const imgElement = card.querySelector('img');

                    if (titleElement && imgElement) {
                        const questionText = titleElement.textContent.trim();

                        // Récupération intelligente du lien :
                        // On regarde l'attribut 'onclick' de l'image : window.location.href='explication_ordi_1.html'
                        const onclickValue = imgElement.getAttribute('onclick');
                        let specificLink = page.url; // Lien par défaut (catégorie) si pas de lien spécifique

                        if (onclickValue) {
                            // On utilise une expression régulière (Regex) pour extraire ce qui est entre les guillemets simples '...'
                            const match = onclickValue.match(/'([^']+)'/);
                            if (match && match[1]) {
                                specificLink = match[1]; // ex: "explication_ordi_1.html"
                            }
                        }

                        allQuestions.push({
                            question: questionText,
                            link: specificLink, // C'est ici que la magie opère !
                            category: page.category
                        });
                    }
                });
            }
            console.log("Questions chargées avec liens spécifiques :", allQuestions.length);
        } catch (error) {
            console.error("Erreur (CORS) : Utilisez Live Server pour tester.", error);
        }
    }

    await loadExternalQuestions();

    // --- 2. GESTION DE L'AFFICHAGE ---

    function createResultItem(item) {
        const div = document.createElement('div');
        div.className = 'accordion-item dynamic-result';

        // Création du bouton avec le texte de la question et le badge
        div.innerHTML = `
            <button class="faq-link result-link">
                ${item.question}
                <span class="category-badge">${item.category}</span>
            </button>
        `;

        // Au clic, on redirige vers le lien spécifique (explication_X.html)
        div.addEventListener('click', () => {
            window.location.href = item.link;
        });

        return div;
    }

    searchInput.addEventListener('input', (e) => {
        const userInput = e.target.value.toLowerCase().trim();

        faqContainer.classList.add('is-active');

        // Nettoyage de la zone d'affichage
        // Note: Si vous n'avez pas créé la div #faq-results-list dans le HTML,
        // le script nettoiera les enfants de faqContainer (sauf le titre h3 si géré manuellement)
        if(resultsList) {
            resultsList.innerHTML = '';
        } else {
            // Nettoyage manuel si pas de conteneur dédié (supprime les anciens résultats dynamiques)
            const oldItems = faqContainer.querySelectorAll('.dynamic-result, .no-result-msg');
            oldItems.forEach(el => el.remove());
        }

        if (userInput.length < 1) {
            return;
        }

        // Filtrage
        const matches = allQuestions.filter(item =>
            item.question.toLowerCase().includes(userInput)
        );

        // Affichage
        const targetContainer = resultsList || faqContainer;

        if (matches.length > 0) {
            matches.forEach(match => {
                targetContainer.appendChild(createResultItem(match));
            });
        } else {
            const noResult = document.createElement('div');
            noResult.className = 'accordion-item no-result-msg';
            noResult.innerHTML = `<div style="padding:15px; color:#999; text-align:center;">Aucune question trouvée pour "${userInput}"</div>`;
            targetContainer.appendChild(noResult);
        }
    });

    searchInput.addEventListener('focus', () => {
        if (searchInput.value.length > 0) {
            faqContainer.classList.add('is-active');
        }
    });

    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !faqContainer.contains(e.target)) {
            faqContainer.classList.remove('is-active');
        }
    });
});