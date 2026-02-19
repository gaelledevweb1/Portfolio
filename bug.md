## Améliorations de structure de projet

### Séparation des préoccupations (Separation of Concerns)
**Date**: [Date de correction]
**Type**: Refactoring / Bonnes pratiques

#### Problèmes identifiés
- CSS inline dans le fichier HTML
- JavaScript inline dans le fichier HTML
- Mauvaise maintenabilité et organisation du code

#### Corrections appliquées

1. **Extraction du CSS**
   - Création du fichier: `style.css`
   - Ajout dans `<head>`: `<link rel="stylesheet" href="asset/style.css">`

2. **Extraction du JavaScript**
   - Création du fichier: `app.js`
   - Ajout avant `</body>`: `<script src="app.js"></script>`


   #### Bénéfices
- ✅ Meilleure organisation du code
- ✅ Séparation des préoccupations (HTML/CSS/JS)
- ✅ Code plus maintenable
- ✅ Respect des bonnes pratiques web
- ✅ Facilite les tests et le débogage

#### Impact sur les tests
- Aucun impact fonctionnel
- Structure de fichiers mise à jour dans les tests Cypress


<!-- reférencement - SEO -->
<!-- .header ici ne convient pas car est dans une div tu devrais utiliser la balise header -->
<!-- meme raison .footer -->
<!-- le  document n'a pas de meta description -->

<!-- accessibilité -->
<!-- absence de la balise main important de la rajouter -->
<!-- pour  les 3 boutons  qui se trouve dans filter-buttons il manque le aria-label -->
<!-- le contrast entre la couleur de l'arriere plan et la couleur du texte p subtitle; div.container;button#add-button,p ( "aucune tache pour le moment..."), div.container --> 
<!-- correction pour le contrast s'aider de cette outil donner par mdn ( https://webaim.org/resources/contrastchecker/?fcolor=A8A3A3&bcolor=FFFFFF ) -->

<!-- boutton manque l'attribut type  avec la specificite pour  les 3 boutons  qui se trouve dans filter-buttons ( pour eux je mettrais type=button), pareil pour le bouton qui a pour texte : Effacer les complétées -->



**bug_scenario 12** : verifie le nombre de caracteres lors de l'ajout de la tache, actuellement cela est limite par la hauteur de la page

# severite : mineur 
# statut : ouvert
# description : Le nombre de caractere pour l'ajout de la tache n'est pas limité en dehors de la hauteur de la page  ce qui peut provoquer des erreurs d'affichages
# comportement actuel : le texte est accepté sans restriction
# comportement attendu : une alerte se déclenche lorsque  le texte pour l'ajout de la tache dépasse 25 caractères 
