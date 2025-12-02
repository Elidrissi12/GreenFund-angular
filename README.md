# GreenFund Angular - Backoffice ADMIN

Ce projet Angular est un **backoffice 100% ADMIN** pour gérer l'application GreenFund. Il se connecte au même backend Spring Boot que l'application Flutter.

## Prérequis

1. **Backend Spring Boot** doit être lancé sur `http://localhost:8080`
2. **Node.js** et **npm** installés

## Installation

```bash
npm install
```

## Démarrage du serveur de développement

```bash
npm start
# ou
ng serve
```

Une fois le serveur lancé, ouvrez votre navigateur sur `http://localhost:4200/`.

**Note importante** : Si vous voyez l'erreur "Cannot GET /", cela signifie que :
- Vous n'êtes pas connecté → vous serez automatiquement redirigé vers `/login`
- Le serveur Angular n'est pas correctement lancé → redémarrez avec `npm start`

## Connexion

1. Accédez à `http://localhost:4200/login`
2. Connectez-vous avec un compte ayant le rôle **ADMIN** (géré par le backend Spring Boot)
3. Si le compte n'est pas ADMIN, l'accès sera refusé

## Fonctionnalités ADMIN

- **Dashboard** : Statistiques globales (utilisateurs, projets, investissements)
- **Projets en attente** : Valider ou rejeter les projets soumis
- **Gestion des utilisateurs** : Activer/désactiver les comptes
- **Transactions** : Historique de toutes les transactions

## Structure du projet

- `src/app/config.ts` : Configuration de l'URL du backend
- `src/app/services/auth.service.ts` : Service d'authentification
- `src/app/services/admin.service.ts` : Service pour les opérations ADMIN
- `src/app/guards/admin.guard.ts` : Garde de route pour protéger les pages ADMIN
- `src/app/pages/` : Composants des pages (login, dashboard, projets, utilisateurs, transactions)

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
