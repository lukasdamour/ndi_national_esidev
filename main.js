document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('main-search-input');
    const faqContainer = document.querySelector('.faq-dropdown-container');
    const items = document.querySelectorAll('.accordion-item');

    // 1. Gérer l'affichage/masquage du conteneur FAQ

    // Afficher la FAQ lorsque l'input a le focus
    searchInput.addEventListener('focus', () => {
        faqContainer.classList.add('is-active');
    });

    // Masquer la FAQ si l'utilisateur clique en dehors de la zone
    document.addEventListener('click', (event) => {
        const isClickInside = faqContainer.contains(event.target) || searchInput.contains(event.target);

        if (!isClickInside) {
            faqContainer.classList.remove('is-active');
            // Fermer toutes les réponses quand le menu global se ferme
            items.forEach(item => {
                item.querySelector('.faq-answer').classList.remove('is-open');
            });
        }
    });

    // 2. Gérer l'ouverture/fermeture des réponses de la FAQ
    items.forEach(item => {
        const link = item.querySelector('.faq-link');
        const answer = item.querySelector('.faq-answer');

        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Si cette réponse est déjà ouverte, la fermer
            if (answer.classList.contains('is-open')) {
                answer.classList.remove('is-open');
            } else {
                // Fermer toutes les autres réponses
                items.forEach(otherItem => {
                    otherItem.querySelector('.faq-answer').classList.remove('is-open');
                });

                // Ouvrir la réponse actuelle
                answer.classList.add('is-open');
            }
        });
    });

    // 3. FILTRAGE AMÉLIORÉ au fur et à mesure de la saisie
    searchInput.addEventListener('keyup', () => {
        const searchTerm = searchInput.value.toLowerCase().trim();

        // S'assurer que le conteneur est ouvert pendant la recherche
        faqContainer.classList.add('is-active');

        // Si le champ est vide, afficher toutes les questions
        if (searchTerm === "") {
            items.forEach(item => item.style.display = 'block');
            return;
        }

        // Sinon, filtrer
        items.forEach(item => {
            const questionData = item.getAttribute('data-question') || "";
            const questionText = item.querySelector('.faq-link').textContent.toLowerCase();

            // Condition de recherche : le terme doit correspondre aux mots-clés OU au texte de la question
            if (questionData.includes(searchTerm) || questionText.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});