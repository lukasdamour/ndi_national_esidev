// ===============================================================
//  JEU NIRD – VERSION SIMPLE (1 seule jauge NIRD)
// ===============================================================

// État principal du jeu
let gameState = {
    scoreNIRD: 50,   // commence neutre
    currentScenario: 0,
};

// Clamp utilitaire
const clamp = (v) => Math.min(100, Math.max(0, v));


// ===============================================================
//  MISE À JOUR DE LA JAUGE NIRD
// ===============================================================
function updateNIRDAlignment() {
    const fill = document.getElementById("alignment-fill");
    const percentage = document.getElementById("alignment-percentage");
    const description = document.getElementById("alignment-description");

    const s = gameState.scoreNIRD;

    fill.style.width = s + "%";
    percentage.textContent = s + "%";

    // Zones visuelles
    if (s >= 75) {
        fill.style.background = "var(--nird-green, #00cc66)";
        description.textContent = "🛡️ Alignement NIRD – Résilience forte";
        description.style.color = "var(--nird-green, #00cc66)";
    }
    else if (s >= 40) {
        fill.style.background = "linear-gradient(90deg, #ff6b6b, #ffbd2e)";
        description.textContent = "⚙️ En transition – équilibre fragile";
        description.style.color = "#ffbd2e";
    }
    else {
        fill.style.background = "var(--accent-color, #ff6b6b)";
        description.textContent = "⚠️ Risque de dépendance numérique";
        description.style.color = "var(--accent-color, #ff6b6b)";
    }
}


// ===============================================================
//  AFFICHAGE D’UN SCÉNARIO
// ===============================================================
function displayScenario() {
    const s = scenarios[gameState.currentScenario];

    document.getElementById("scenario-title").textContent = s.title;
    document.getElementById("scenario-text").textContent = s.text;

    const container = document.getElementById("options-container");
    container.innerHTML = "";

    // Génération des boutons
    s.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";

        btn.innerHTML = `
            <strong style="color: white;">${opt.label}</strong>
            <br><span class="option-subtext">${opt.subtext}</span>
        `;

        btn.addEventListener("click", () => makeChoice(opt));
        container.appendChild(btn);
    });

    // Masquer feedback / next au chargement
    document.getElementById("choice-feedback").style.display = "none";
    document.getElementById("next-btn").style.display = "none";
}

// ===============================================================
//  LORSQU’UN CHOIX EST EFFECTUÉ
// ===============================================================
function makeChoice(option) {

    // 1. BLOQUER LES BOUTONS
    // On récupère tous les boutons et on les désactive
    const allButtons = document.querySelectorAll(".option-btn");
    allButtons.forEach(btn => {
        btn.disabled = true;
        btn.style.cursor = "not-allowed"; // Change le curseur
        btn.style.opacity = "0.6";        // Grise légèrement les boutons
    });

    // 2. Application du score (code existant)
    gameState.scoreNIRD = clamp(gameState.scoreNIRD + option.effects);

    // 3. Mise à jour UI (code existant)
    updateNIRDAlignment();

    // 4. Feedback (code existant)
    document.getElementById("choice-text").textContent = option.explanation;
    document.getElementById("choice-feedback").style.display = "block";

    // 5. Affiche bouton "Étape suivante" (code existant)
    const nextBtn = document.getElementById("next-btn");
    nextBtn.style.display = "inline-block";
    nextBtn.onclick = gotoNextScenario;
}


// ===============================================================
//  SCÉNARIO SUIVANT OU ÉCRAN FINAL
// ===============================================================
function gotoNextScenario() {
    gameState.currentScenario++;

    if (gameState.currentScenario >= scenarios.length) {
        showEndScreen();
    } else {
        displayScenario();
    }
}


// ===============================================================
//  ÉCRAN FINAL
// ===============================================================
function showEndScreen() {
    const end = document.getElementById("end-screen");
    const tag = document.getElementById("end-tag");
    const title = document.getElementById("end-title");
    const desc = document.getElementById("end-description");

    const score = gameState.scoreNIRD;

    document.querySelector(".game-card").scrollIntoView({ behavior: "smooth" });

    // Logique simple : final selon score
    if (score >= 75) {
        tag.textContent = "NIRD Champion";
        title.textContent = "Tu as construit un numérique résilient et durable !";
        desc.textContent = "Ton établissement est souverain, écologique, coopératif, aligné sur les valeurs du libre.";
    }
    else if (score >= 40) {
        tag.textContent = "En Transition";
        title.textContent = "Tu avances vers un numérique plus durable.";
        desc.textContent = "Quelques efforts supplémentaires permettraient d’atteindre l’autonomie numérique.";
    }
    else {
        tag.textContent = "Empire Goliath";
        title.textContent = "Les choix renforcent la dépendance numérique.";
        desc.textContent = "Cycles commerciaux, coûts récurrents et manque de souveraineté numérique.";
    }

    end.style.display = "block";

    document.getElementById("restart-btn").onclick = resetGame;
}


// ===============================================================
//  RECOMMENCER LE JEU
// ===============================================================
function resetGame() {
    gameState.scoreNIRD = 50;
    gameState.currentScenario = 0;

    document.getElementById("end-screen").style.display = "none";

    updateNIRDAlignment();
    displayScenario();
}


// ===============================================================
//  SCÉNARIOS (corrigés & simplifiés pour compatibilité JS)
// ===============================================================
const scenarios = [
    // --- THÈME 1 : MATÉRIEL & OBSOLESCENCE (Goliath : La Surconsommation) ---
    {
        title: "1. L'Ultimatum de Windows 10",
        text: "Septembre 2025. Microsoft arrête le support. Vos 150 PC sont fonctionnels mais jugés 'obsolètes' par le logiciel. L'administration s'inquiète.",
        options: [
            {
                label: "Tout remplacer par du neuf",
                subtext: "Facile, mais désastreux pour la planète",
                effects: -5,
                explanation: "❌ IMPACT CARBONE CRITIQUE. 75% de la pollution d'un PC vient de sa fabrication. Vous jetez du matériel qui marche."
            },
            {
                label: "Passer sous Linux (NIRD)",
                subtext: "Prolonge la vie des PC de 5 à 10 ans",
                effects: +5,
                explanation: "✅ NIRD APPROUVÉ. En changeant le logiciel, vous sauvez le matériel. C'est écologique et économique."
            }
        ]
    },
    {
        title: "2. Pédagogie du 'Faire'",
        text: "Le parc informatique a besoin d'une maintenance. C'est une opportunité d'apprentissage pour les élèves de la filière numérique.",
        options: [
            {
                label: "Externaliser à une société privée",
                subtext: "Les élèves restent consommateurs passifs",
                effects: -5,
                explanation: "⚠️ OCCASION MANQUÉE. Les élèves utilisent des boîtes noires sans comprendre comment ça marche. On perd l'autonomie."
            },
            {
                label: "Créer un atelier 'Hardware & OS'",
                subtext: "Les élèves apprennent en réparant (Savoirs)",
                effects: +5,
                explanation: "✅ ÉMANCIPATION. L'école ne forme pas des consommateurs, mais des citoyens capables de maîtriser la technologie."
            }
        ]
    },
    {
        title: "3. La Tablette 'Magique'",
        text: "Une grande marque propose des tablettes à tarif réduit pour l'école, mais impossible d'installer autre chose que leurs applications.",
        options: [
            {
                label: "Accepter l'offre (Enfermement)",
                subtext: "Pas cher, mais écosystème fermé",
                effects: -5,
                explanation: "❌ PIÈGE DORÉ. L'école devient dépendante d'une marque. Une fois équipés, vous serez obligés de tout racheter chez eux."
            },
            {
                label: "Refuser et choisir du matériel ouvert",
                subtext: "Privilégier l'interopérabilité",
                effects: +5,
                explanation: "✅ LIBERTÉ. Vous gardez le contrôle. Si la marque disparaît ou change ses prix, vous n'êtes pas bloqués."
            }
        ]
    },
    {
        title: "4. L'Imprimante Capricieuse",
        text: "Les imprimantes de l'école refusent les cartouches génériques et demandent une connexion internet permanente.",
        options: [
            {
                label: "Acheter les cartouches officielles",
                subtext: "Obéir aux DRM du fabricant",
                effects: -4,
                explanation: "⚠️ GASPILLAGE. Vous soutenez des pratiques anticoncurrentielles et polluantes."
            },
            {
                label: "Opter pour des imprimantes durables",
                subtext: "Modèles sans DRM ni obsolescence",
                effects: +4,
                explanation: "✅ RESPONSABLE. Vous choisissez du matériel réparable qui respecte l'utilisateur et le budget."
            }
        ]
    },

    // --- THÈME 2 : DONNÉES & SOUVERAINETÉ (Goliath : Le Capitalisme de Surveillance) ---
    {
        title: "5. Stockage des Devoirs",
        text: "Les professeurs ont besoin d'un cloud pour récupérer les travaux des élèves. Google Drive est gratuit et 'pratique'.",
        options: [
            {
                label: "Utiliser Google/Microsoft",
                subtext: "Données hébergées aux USA (Patriot Act)",
                effects: -6,
                explanation: "❌ ALERTE RGPD. Les données scolaires servent à profiler les enfants commercialement. C'est illégal et dangereux."
            },
            {
                label: "Utiliser 'La Forge' / Nextcloud",
                subtext: "Hébergement souverain et éthique",
                effects: +6,
                explanation: "✅ SOUVERAINETÉ. Les données restent la propriété de l'école et des élèves, protégées par le droit européen."
            }
        ]
    },
    {
        title: "6. La Messagerie de l'Équipe",
        text: "Pour communiquer rapidement, les enseignants créent un groupe WhatsApp. C'est simple, mais c'est Meta (Facebook).",
        options: [
            {
                label: "Rester sur WhatsApp",
                subtext: "Facilité au prix de la vie privée",
                effects: -4,
                explanation: "⚠️ SURVEILLANCE. Les métadonnées des échanges professionnels sont aspirées par un géant publicitaire."
            },
            {
                label: "Passer à Tchap / Signal",
                subtext: "Outils sécurisés de l'État ou Libres",
                effects: +5,
                explanation: "✅ SÉCURITÉ. Tchap est conçu pour les agents publics. Pas de pub, pas de traçage, confidentialité totale."
            }
        ]
    },
    {
        title: "7. La Vidéo en Classe",
        text: "Un prof veut montrer une vidéo éducative sans publicités ciblées et sans algorithmes d'addiction.",
        options: [
            {
                label: "Lien YouTube classique",
                subtext: "Pubs, tracking et distractions",
                effects: -3,
                explanation: "❌ ÉCONOMIE DE L'ATTENTION. L'élève est capté par l'algorithme de recommandation plutôt que par le cours."
            },
            {
                label: "Utiliser Pods / PeerTube",
                subtext: "Plateformes éducatives sans pub",
                effects: +4,
                explanation: "✅ CADRE SEREIN. L'élève accède au contenu pédagogique pur, sans distraction commerciale."
            }
        ]
    },
    {
        title: "8. Les Notes Scolaires",
        text: "Une start-up propose une appli 'révolutionnaire' pour les notes, mais ses conditions d'utilisation sont floues.",
        options: [
            {
                label: "Adopter l'appli à la mode",
                subtext: "On ne lit pas les CGU...",
                effects: -5,
                explanation: "⚠️ DANGER. Si c'est gratuit, c'est que les données de scolarité de l'élève sont le produit vendu."
            },
            {
                label: "Rester sur l'ENT Académique",
                subtext: "Cadre de confiance contrôlé",
                effects: +5,
                explanation: "✅ PROTECTION. L'Espace Numérique de Travail garantit que les résultats scolaires restent confidentiels."
            }
        ]
    },

    // --- THÈME 3 : LOGICIELS & FORMATS (Goliath : L'Enfermement Propriétaire) ---
    {
        title: "9. La Guerre des Formats",
        text: "L'administration envoie des fichiers .docx. Les familles sans licence Office ne peuvent pas les ouvrir correctement.",
        options: [
            {
                label: "Forcer l'achat de Word",
                subtext: "Créer une barrière financière",
                effects: -5,
                explanation: "❌ EXCLUSION. L'école publique ne doit pas obliger les familles à acheter des logiciels privés."
            },
            {
                label: "Standardiser sur LibreOffice (.odt)",
                subtext: "Format ouvert et gratuit pour tous",
                effects: +6,
                explanation: "✅ INCLUSION. Riche ou pauvre, chaque famille peut lire les documents de l'école sans payer."
            }
        ]
    },
    {
        title: "10. Retouche Photo",
        text: "Pour le cours d'art, il faut un logiciel de retouche. Photoshop coûte cher en abonnement mensuel.",
        options: [
            {
                label: "Payer des licences Adobe",
                subtext: "Coût récurrent élevé",
                effects: -4,
                explanation: "⚠️ DÉPENDANCE FINANCIÈRE. Dès qu'on arrête de payer, on perd l'outil. C'est de la location à vie."
            },
            {
                label: "Utiliser GIMP ou Krita",
                subtext: "Logiciels Libres professionnels",
                effects: +4,
                explanation: "✅ PÉRENNITÉ. Des outils puissants, gratuits et installables chez l'élève pour qu'il pratique à la maison."
            }
        ]
    },
    {
        title: "11. Navigateur Web",
        text: "Quel navigateur installer par défaut sur les PC du CDI ? Chrome est populaire mais très curieux.",
        options: [
            {
                label: "Google Chrome",
                subtext: "Le standard... de la collecte de données",
                effects: -3,
                explanation: "❌ TRACKING. Chrome envoie l'historique de navigation à Google pour cibler les utilisateurs."
            },
            {
                label: "Mozilla Firefox",
                subtext: "Respect de la vie privée, non but lucratif",
                effects: +3,
                explanation: "✅ HYGIÈNE NUMÉRIQUE. Un navigateur qui défend le web ouvert et protège les élèves des traceurs."
            }
        ]
    },
    {
        title: "12. Visioconférence",
        text: "Pour une réunion parents-profs à distance, il faut choisir un outil.",
        options: [
            {
                label: "Zoom (Version gratuite)",
                subtext: "Limité à 40min, données aux USA",
                effects: -3,
                explanation: "⚠️ RISQUE. Les conversations ne sont pas garanties confidentielles et le service peut changer ses règles."
            },
            {
                label: "BigBlueButton (Apps.education)",
                subtext: "Outil de l'État pour l'éducation",
                effects: +4,
                explanation: "✅ ADAPTÉ. Un outil conçu pour la classe virtuelle, souverain et sans coupure publicitaire."
            }
        ]
    },

    // --- THÈME 4 : CULTURE & COMMUNAUTÉ (David : Le Village Résistant) ---
    {
        title: "13. Budget Informatique",
        text: "La collectivité débloque un budget exceptionnel. Comment l'investir intelligemment ?",
        options: [
            {
                label: "Acheter des gadgets (VR, TBI...)",
                subtext: "Effet 'Wow' éphémère",
                effects: -4,
                explanation: "❌ GADGETISATION. Le matériel finit souvent au placard. L'innovation pédagogique ne s'achète pas."
            },
            {
                label: "Investir dans l'Humain",
                subtext: "Formation des profs au Libre",
                effects: +6,
                explanation: "✅ DURABLE. Former les équipes crée une culture numérique pérenne, bien plus utile que du matériel."
            }
        ]
    },
    {
        title: "14. Bug Critique",
        text: "Un logiciel libre utilisé par l'école a un bug gênant. Personne ne sait comment le régler.",
        options: [
            {
                label: "Abandonner et revenir au propriétaire",
                subtext: "La solution de facilité",
                effects: -5,
                explanation: "⚠️ DÉFAITISME. Retourner à la dépendance n'est pas une solution long terme."
            },
            {
                label: "Contribuer sur 'La Forge'",
                subtext: "Signaler le bug ou financer le correctif",
                effects: +6,
                explanation: "✅ ESPRIT COMMUN. En aidant à corriger le bug, vous aidez votre école et toutes les autres écoles de France."
            }
        ]
    },
    {
        title: "15. Wifi de l'Établissement",
        text: "Faut-il filtrer l'accès internet des élèves ?",
        options: [
            {
                label: "Tout bloquer sauf Wikipedia",
                subtext: "Internet est dangereux",
                effects: -2,
                explanation: "⚠️ ILLUSOIRE. La surprotection empêche l'éducation aux risques. Les élèves contourneront les blocages."
            },
            {
                label: "Filtrage légal + Éducation",
                subtext: "Apprendre à naviguer",
                effects: +3,
                explanation: "✅ RESPONSABILISATION. On protège, mais surtout on apprend aux élèves à repérer les fausses infos et les dangers."
            }
        ]
    },
    {
        title: "16. Cours de Code",
        text: "On doit initier les élèves à la programmation (SNT/NSI).",
        options: [
            {
                label: "Apprendre sur un outil fermé",
                subtext: "Langage propriétaire d'une marque",
                effects: -3,
                explanation: "❌ ENFERMEMENT. L'élève apprend à utiliser un produit, pas à comprendre la logique informatique universelle."
            },
            {
                label: "Utiliser Python / Scratch",
                subtext: "Langages standards et ouverts",
                effects: +4,
                explanation: "✅ UNIVERSEL. Ces compétences serviront partout, sur n'importe quel système, toute leur vie."
            }
        ]
    },

    // --- THÈME 5 : ÉCOLOGIE & LOI (Le contexte légal) ---
    {
        title: "17. Loi REEN & AGEC",
        text: "La loi impose de réduire l'empreinte environnementale du numérique. L'inspection demande des comptes.",
        options: [
            {
                label: "Ignorer et continuer comme avant",
                subtext: "L'écologie c'est pour plus tard",
                effects: -5,
                explanation: "❌ HORS-LA-LOI. Les établissements publics doivent montrer l'exemple en matière de sobriété numérique."
            },
            {
                label: "Plan d'action NIRD",
                subtext: "Achats responsables et sobriété",
                effects: +5,
                explanation: "✅ EXEMPLAIRE. Vous respectez la loi et formez les éco-citoyens de demain."
            }
        ]
    },
    {
        title: "18. Serveurs Énergivores",
        text: "La salle des serveurs de l'école consomme énormément d'électricité et de clim.",
        options: [
            {
                label: "Payer la facture sans rien dire",
                subtext: "C'est la technique, c'est comme ça",
                effects: -3,
                explanation: "⚠️ PASSIF. Le numérique représente 4% des gaz à effet de serre mondiaux, il faut agir."
            },
            {
                label: "Rationaliser et Virtualiser",
                subtext: "Moins de machines, mieux utilisées",
                effects: +4,
                explanation: "✅ SOBRIÉTÉ. Optimiser les serveurs réduit la facture et l'impact carbone immédiatement."
            }
        ]
    },
    {
        title: "19. Les Déchets Électroniques (DEEE)",
        text: "Une salle informatique complète est définitivement hors service (trop vieux, cassé).",
        options: [
            {
                label: "Mettre à la benne",
                subtext: "Débarras rapide",
                effects: -5,
                explanation: "❌ POLLUTION. Les métaux lourds vont polluer les sols. C'est un gâchis de ressources rares."
            },
            {
                label: "Filière de recyclage certifiée",
                subtext: "Récupération des métaux précieux",
                effects: +4,
                explanation: "✅ CIRCULAIRE. Ce qui ne peut être réparé est recyclé pour fabriquer les appareils de demain."
            }
        ]
    },
    {
        title: "20. L'Héritage",
        text: "Vous quittez l'établissement. Que laissez-vous au prochain responsable numérique ?",
        options: [
            {
                label: "Des abonnements à payer",
                subtext: "Logiciels loués, rien ne nous appartient",
                effects: -10,
                explanation: "❌ DETTE TECHNIQUE. Vous laissez une école dépendante et vulnérable financièrement."
            },
            {
                label: "Une infrastructure autonome",
                subtext: "Logiciels libres et documentation",
                effects: +10,
                explanation: "🏆 VICTOIRE NIRD. Vous laissez un 'Village Résistant' capable de fonctionner librement et durablement !"
            }
        ]
    }
];


// ===============================================================
//  INITIALISATION AU CHARGEMENT
// ===============================================================
document.addEventListener("DOMContentLoaded", () => {
    updateNIRDAlignment();
    displayScenario();
});
