# 📋 Todo List - Projet de Test Cypress

> **Projet Portfolio QA** - Démonstration de mes compétences en tests automatisés E2E

## 🎯 Objectif

Démontrer ma découverte de **Cypress** et des **tests E2E** à travers une application Todo List complète.

## 📌 Naissance du projet

**Contexte :** Apprentissage de Cypress et des bonnes pratiques QA.

**Division des rôles :**
- 🤖 **Application** : Base générée via Claude.AI
- 🧪 **Tests & QA** : mon travail
  - Réalisation en cours des tests Cypress
  - Documentation des bugs (voir BUGS.md)
  - Amélioration structure code (voir quality.md)
  - Rapport QA professionnel ( non realisé encore)

**Approche réaliste :** Découverte du métier QA: je teste des applications existantes. Cette méthodologie reflète un environnement professionnel.

## ✨ Fonctionnalités testées
[... garde cette section ...]

## 🧪 Couverture de tests
[... garde cette section avec tes ajouts ...]

## 🛠️ Stack technique

**Application :**
- HTML5, CSS3, JavaScript (Vanilla)
- Responsive Design

**Tests & QA :**
- Cypress v15.10.0
- Node.js v24.11.1
- Git pour versioning

**Environnement :**
- Laragon (serveur local)
- VS Code
- Windows [ou ton OS]

**Plugin :**
- Eslint (commande :  npx.cmd eslint, npx.cmd eslint . --fix )
- typescript
- cypress-real-events

**aide pour realiser ce projet afin d'acquérir les bonnes pratiques**
 - ia (copilote, claude.ai): assistant pour comprendre mes erreurs et me dire si il y avait des fragilites en logique
 -  ce cours sur youTube (pour la mise en place de la page object model : https://www.youtube.com/watch?v=uJApT71B0ZQ)
 -  cette plateforme : https://testautomationu.applitools.com/cypress-getting-started/index.html
 - documentations ( cypress, typescript, eslint)

## 📂 Structure du projet
```
todo-list-cypress/
├── todo-list-cypress.html              # Application principale
├──asset
    |__ style.css               # Styles (extrait pour bonnes pratiques)
├── app.js                  # Logic (extrait pour bonnes pratiques)
├── cypress/
│   └── e2e/
│       └── spe.cy.js # Suite de tests (MON TRAVAIL)
├── cypress.config.js       # Configuration Cypress
├── bug.md                  # Bugs identifiés (MON ANALYSE)
|-quality.md                # Amelioration qualite identifiés (MON ANALYSE)
├── QA-REPORT.md           # Rapport QA complet (MON TRAVAIL)
└── README.md              # Ce fichier
```

## 🚀 Installation et lancement
Laragon full : v6.0

## 📊 Résultats des tests

  (Results)

  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ Tests:        25                                                                               │
  │ Passing:      24                                                                               │
  │ Failing:      1                                                                                │
  │ Pending:      0                                                                                │
  │ Skipped:      0                                                                                │
  │ Screenshots:  3                                                                                │
  │ Video:        false                                                                            │
  │ Duration:     29 seconds                                                                       │
  │ Spec Ran:     spec.cy.ts                                                                       │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘

  - cf : dossier 'screenshots'

## 🎓 Compétences démontrées

**Tests Cypress :**
- ✅ Sélection d'éléments (`data-testid`, sélecteurs CSS)
- ✅ Assertions (`should`, `contain`, `be.visible`)
- ✅ Interactions utilisateur (`type`, `click`, `check`)
- ✅ Tests de workflows E2E complets
- ✅ Validation JavaScript (alertes)
- ✅ Organisation avec `describe` et `beforeEach`

**Compétences QA :**
- ✅ Analyse et documentation de bugs
- ✅ Amélioration de code (refactoring en cours)
- ✅ Bonnes pratiques (séparation des préoccupations)
- ✅ Versionning Git

## 🔍 Améliorations apportées

Au-delà des tests, j'ai identifié et corrigé plusieurs problèmes :

- ✅ **Structure HTML** : Ajout balise `<main>` pour sémantique
- ✅ **Séparation fichiers** : CSS et JS extraits dans fichiers dédiés
- ✅ **Documentation** : BUGS.md et QA-REPORT.md complets
- ✅ **Accessibilité** : Tests ARIA et navigation clavier

Voir `BUGS.md` pour détails.

## 📝 Apprentissages clés

1. **Importance des data-testid** pour maintenance des tests
2. **Gestion des animations** en tests E2E
3. **Tests de workflows** vs tests unitaires
4. **Documentation QA** professionnelle ( non faite encore)
5. **Approche pragmatique** : tester > créer

## 📧 Contact

**Sibaud**
- 📧 gaellesibaud@gmail.com
- 🐙 [GitHub](github.com/gaelledevweb1)

---

*Projet QA - Février 2026*  
*Application de base : Claude.AI | Tests & QA : Sibaud*