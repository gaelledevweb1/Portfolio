# documentation : installation  sur laragon - vs code;
# ** nouveau dossier :  todolist_claudeAI_project_Test_cypress
# ** Copier les fichiers du projet dans ce dossier :
#     - todo-list-cypress.html
#     - package.json
#     - cypress.config.js
# ** sur laragon  : ls (selectionner dossier),  cd todolist_claudeAI_project_Test_cypress
# ** installation de cypress : npm init -y , npm install --save-dev cypress
# ** ouverture de cypress :  npx cypress open
# ** extension de cypress pour vs code : 1.	Cypress Snippets par Andrew         Krawchyk , 
#                                        2.	Cypress Helper par Oleksandr Shevtsov










<!-- !adapter la structure dossier finale par rapport a ce que j'ai réellement -->

````
Structure des dossiers finale :
```
todo-list-cypress/
├── todo-list-cypress.html
├── package.json
├── cypress.config.js
├── cypress/
│   ├── e2e/
│   │   └── todo-list.cy.js
│   ├── screenshots/
│   └── videos/
└── README.md
```

<!-- !voir cette étape ici car probablement ce que je fais ne conviens pas  -->
### Étape 4 : Lancer le serveur
```bash
# Dans un premier terminal
npm run server

# Le serveur démarre sur http://localhost:8080
```

### Étape 5 : Lancer les tests
```bash
# Dans un second terminal

# Mode interactif (recommandé pour débuter)
npm run test:open

# Mode headless (ligne de commande)
npm test
```

## 🎯 Commandes utiles

### Serveur local
```bash
npm run server              # Démarre le serveur HTTP sur le port 8080
```

### Tests Cypress
```bash
npm run test:open          # Ouvre l'interface Cypress (mode interactif)
npm test                   # Lance tous les tests en mode headless
npm run test:chrome        # Lance les tests sur Chrome
npm run test:firefox       # Lance les tests sur Firefox
npm run test:edge          # Lance les tests sur Edge
```

### Développement
```bash
npm run dev                # Lance serveur + Cypress en même temps
```

## 📝 Vérification de l'installation

### Test rapide :

1. **Ouvrir l'application dans le navigateur**
   ```
   http://localhost:8080/todo-list-cypress.html
   ```
   
2. **Vérifier que l'application fonctionne**
   - Ajoutez une tâche
   - Cochez-la
   - Supprimez-la

3. **Lancer Cypress**
   ```bash
   npm run test:open
   ```
   
4. **Sélectionner le test**
   - Cliquez sur "E2E Testing"
   - Choisissez un navigateur
   - Cliquez sur "todo-list.cy.js"
   - Les tests devraient s'exécuter ✅

## ❗ Problèmes courants

### Problème : "Cannot GET /todo-list-cypress.html"
**Solution :** Vérifiez que le serveur est lancé sur le bon port
```bash
npm run server
# Doit afficher : "Available on: http://localhost:8080"
```

### Problème : "baseUrl is not set"
**Solution :** Vérifiez que `cypress.config.js` contient :
```javascript
baseUrl: 'http://localhost:8080'
```

### Problème : Les tests échouent à cause des animations
**Solution :** Les `cy.wait(400)` sont déjà ajoutés dans les tests pour gérer les animations

### Problème : Port 8080 déjà utilisé
**Solution :** Modifiez le port dans package.json et cypress.config.js
```json
// package.json
"server": "npx http-server -p 3000"

// cypress.config.js
baseUrl: 'http://localhost:3000'
```

## 🎓 Premiers pas avec Cypress

### 1. Explorer l'interface Cypress
- **Spec List** : Liste de tous vos fichiers de test
- **Test Runner** : Affiche l'exécution en temps réel
- **Selector Playground** : Aide à trouver les sélecteurs

### 2. Comprendre un test simple
```javascript
it('devrait ajouter une tâche', () => {
  cy.get('[data-testid="task-input"]').type('Ma tâche')
  cy.get('[data-testid="add-button"]').click()
  cy.get('[data-testid="task-item"]').should('have.length', 1)
})
```

### 3. Déboguer un test
- Utilisez `.debug()` pour mettre en pause
- Utilisez `.pause()` pour arrêter l'exécution
- Cliquez sur les commandes dans la barre de gauche pour voir l'état

### 4. Modifier un test
1. Ouvrez `cypress/e2e/todo-list.cy.js`
2. Modifiez un test
3. Sauvegardez
4. Cypress recharge automatiquement ! 🔄

## 📚 Ressources complémentaires

- [Documentation officielle Cypress](https://docs.cypress.io/)
- [Best Practices Cypress](https://docs.cypress.io/guides/references/best-practices)
- [Cypress Examples](https://example.cypress.io/)
- [Chaîne YouTube Cypress](https://www.youtube.com/cypress)

## ✅ Checklist de démarrage

- [ ] Node.js installé (v14+)
- [ ] Dépendances installées (`npm install`)
- [ ] Structure de dossiers créée
- [ ] Fichier de test copié dans `cypress/e2e/`
- [ ] Serveur HTTP lancé
- [ ] Tests lancés avec succès
- [ ] Application testée manuellement
- [ ] Premier test Cypress exécuté ✨

## 🎉 Vous êtes prêt !

Votre environnement de test est configuré. Vous pouvez maintenant :
1. Exécuter les 32 tests fournis
2. Modifier les tests existants
3. Créer vos propres tests
4. Ajouter de nouvelles fonctionnalités à l'application

**Bon testing ! 🚀**
