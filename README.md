# Kiziwa — site web

Site de l'agence Kiziwa : automatisation de processus et agents IA sur mesure. Bilingue français et anglais.

En ligne :
- Français : https://paul-kombetto1.github.io/kiziwa/
- Anglais : https://paul-kombetto1.github.io/kiziwa/en/

## Pages
- `index.html` : accueil (deux expertises : cinq flux d'automatisation et agents IA sur mesure, démonstration LeadFlow, explorateur « Votre métier » sur six métiers, parcours horizontal de ce que nous avons construit, méthode et prix, engagements, FAQ, puis l'assistant Kiziwa pour les autres questions).
- `systemes.html` : plus de 20 systèmes construits, filtrables, en trois mises en page (zigzag, affiches en défilé, vitrines), avec une fiche détaillée par projet.
- `diagnostic.html` : réservation du diagnostic gratuit par un formulaire simple de six champs (envoi par e-mail), puis déroulé, garantie et FAQ.
- `realisations.html` : redirige vers `systemes.html` (anciens liens).
- `en/` : les mêmes pages en anglais (mêmes noms de fichiers). Le bouton FR / EN du menu passe d'une langue à l'autre.

## Modifier le contenu
- Projets et métiers : `js/data.js` (français) et `js/data-en.js` (anglais). Garder les mêmes identifiants dans les deux fichiers.
- Styles : `css/style.css` (couleurs et polices de la charte Kiziwa).
- Interactions : `js/main.js` (animation du héros, schémas animés, démonstration, explorateur par métier, défilé et fiches), `js/diagnostic.js` (formulaire de réservation) et `js/assistant.js` (assistant de l'accueil, qui répond à partir d'une base de réponses écrites, sans IA générative ni serveur).
- Les scripts détectent la langue avec l'attribut `lang` de la page.

Site statique : HTML, CSS et JavaScript, sans dépendance.
