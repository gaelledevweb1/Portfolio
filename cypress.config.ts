import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    // URL de base de l'application
    baseUrl: "http://localhost/todolist_claudeAI_project_Test_cypress",

    // Dimensions de la fenêtre du navigateur
    viewportWidth: 1280,
    viewportHeight: 720,

    // Timeout par défaut pour les commandes
    defaultCommandTimeout: 4000,

    // Timeout pour le chargement des pages
    pageLoadTimeout: 10000,

    // Désactiver la vidéo pour les tests plus rapides
    video: false,

    // Captures d'écran en cas d'échec uniquement
    screenshotOnRunFailure: true,

    // Configuration des captures d'écran
    screenshotsFolder: "cypress/screenshots",

    // Dossier des vidéos
    videosFolder: "cypress/videos",

    // Support de fichiers
    supportFile:  "cypress/support/e2e.ts",

    // Stratégie de retry pour les tests flaky
    retries: {
      runMode: 2,
      openMode: 0,
    },


    // todo :  configurer les navigateurs

    // Option non standard: retirer si inutile
    // allowCypressEnv: false,
  },
});