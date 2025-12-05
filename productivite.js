// Fonction pour ouvrir une modale spécifique
function openModal(modalId, event) {
    // Si l'utilisateur a cliqué sur un lien à l'intérieur de la carte, on n'ouvre pas la modale
    if (event) {
        const isLink = event.target.closest('a');
        if (isLink) {
            return;
        }
    }

    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('is-visible');
        document.body.style.overflow = 'hidden'; // Bloque le scroll
    }
}

// Fonction pour fermer
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('is-visible');
        document.body.style.overflow = 'auto'; // Réactive le scroll
    }
}

// Fermeture au clic extérieur
document.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal-overlay')) {
        const activeModal = document.querySelector('.modal-overlay.is-visible');
        if (activeModal) {
            activeModal.classList.remove('is-visible');
            document.body.style.overflow = 'auto';
        }
    }
});

// Fermeture avec Echap
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        const activeModal = document.querySelector('.modal-overlay.is-visible');
        if (activeModal) {
            activeModal.classList.remove('is-visible');
            document.body.style.overflow = 'auto';
        }
    }
});