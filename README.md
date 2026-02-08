# Plateforme SaaS Immobilière - Laravel + GraphQL + React

Une plateforme SaaS complète pour la gestion immobilière multi-agences avec Laravel, Lighthouse GraphQL et React.

## 🎯 Fonctionnalités

- **Multi-Tenant** : Chaque agence a ses propres données isolées
- **Gestion des Propriétés** : Créer, éditer, supprimer et publier des annonces
- **Gestion des Leads** : Suivi des demandes de contact et attribution aux agents
- **Authentification JWT** : Sécurité basée sur JWT avec Laravel Sanctum
- **API GraphQL** : API complète avec Lighthouse GraphQL
- **Dashboard Réactif** : Interface React moderne et intuitive
- **Responsive Design** : Fonctionne sur tous les appareils

## 📋 Architecture

```
immo-laravel-graphql/
├── app/
│   ├── Models/              # Modèles Eloquent
│   ├── GraphQL/
│   │   ├── Mutations/       # Mutations GraphQL
│   │   └── Queries/         # Queries GraphQL
│   └── Http/Controllers/
├── database/
│   ├── migrations/          # Migrations de base de données
│   └── seeders/             # Seeders pour les données de test
├── graphql/
│   └── schema.graphql       # Schéma GraphQL
├── frontend/                # Application React
│   ├── src/
│   │   ├── pages/          # Pages React
│   │   ├── components/     # Composants réutilisables
│   │   ├── hooks/          # Hooks personnalisés
│   │   ├── graphql/        # Requêtes GraphQL
│   │   └── apolloClient.ts # Configuration Apollo Client
│   └── package.json
├── docker-compose.yml       # Configuration Docker
└── README.md
```

## 🚀 Installation

### Prérequis

- PHP 8.2+
- Composer
- Node.js 18+
- MySQL 8.0+
- Docker & Docker Compose (optionnel)

### Installation Locale

1. **Cloner le repository**
```bash
git clone <repository-url>
cd immo-laravel-graphql
```

2. **Installer les dépendances Laravel**
```bash
composer install
```

3. **Configurer l'environnement**
```bash
cp .env.example .env
php artisan key:generate
```

4. **Configurer la base de données**
```bash
# Éditer .env avec vos paramètres MySQL
DB_HOST=127.0.0.1
DB_DATABASE=immo_saas
DB_USERNAME=root
DB_PASSWORD=
```

5. **Exécuter les migrations**
```bash
php artisan migrate
php artisan db:seed
```

6. **Démarrer le serveur Laravel**
```bash
php artisan serve
```

7. **Installer et démarrer le frontend React**
```bash
cd frontend
npm install
npm run dev
```

### Installation avec Docker

```bash
docker-compose up -d
```

Accédez à l'application :
- Frontend : http://localhost:5173
- Backend : http://localhost:8000
- GraphQL Playground : http://localhost:8000/graphiql

## 📚 API GraphQL

### Authentification

**Login**
```graphql
mutation {
  login(email: "user@example.com", password: "password") {
    token
    user {
      id
      name
      email
      role
    }
  }
}
```

### Propriétés

**Lister les propriétés**
```graphql
query {
  properties(agencyId: 1, status: "available") {
    id
    title
    price
    currency
    address
    city
    bedrooms
    bathrooms
    media {
      id
      url
    }
  }
}
```

**Créer une propriété**
```graphql
mutation {
  createProperty(input: {
    title: "Bel appartement"
    type: "apartment"
    price: 250000
    address: "123 Rue de Paris"
    city: "Paris"
    country: "France"
  }) {
    id
    title
    price
  }
}
```

### Leads

**Lister les leads**
```graphql
query {
  leads(agencyId: 1) {
    id
    firstName
    lastName
    email
    phone
    status
    property {
      title
    }
  }
}
```

**Créer un lead**
```graphql
mutation {
  createLead(input: {
    agencyId: 1
    firstName: "Jean"
    lastName: "Dupont"
    email: "jean@example.com"
    phone: "0612345678"
    message: "Intéressé par la propriété"
  }) {
    id
    firstName
    status
  }
}
```

## 🔐 Rôles et Permissions

- **super_admin** : Accès complet à la plateforme
- **agency_admin** : Gestion de son agence et de ses propriétés
- **agent** : Gestion des propriétés et leads assignés
- **user** : Accès en lecture seule

## 📁 Structure de la Base de Données

### Agencies
- Informations de l'agence
- Paramètres personnalisés
- Plan d'abonnement

### Users
- Utilisateurs de l'agence
- Rôles et permissions
- Authentification JWT

### Properties
- Annonces immobilières
- Détails et caractéristiques
- Statut et publication

### Media
- Photos et vidéos des propriétés
- Métadonnées et ordre

### Leads
- Demandes de contact
- Attribution aux agents
- Suivi du statut

### Plans
- Plans d'abonnement
- Limites et fonctionnalités

## 🛠️ Développement

### Ajouter une nouvelle mutation GraphQL

1. Créer le fichier dans `app/GraphQL/Mutations/`
2. Implémenter la classe avec la méthode `resolve()`
3. Ajouter la mutation au schéma GraphQL

### Ajouter une nouvelle page React

1. Créer le fichier dans `frontend/src/pages/`
2. Ajouter la route dans `App.tsx`
3. Utiliser les hooks Apollo pour les requêtes

## 📝 Fichiers Importants

- `graphql/schema.graphql` - Schéma GraphQL complet
- `app/Models/` - Modèles Eloquent
- `frontend/src/graphql/queries.ts` - Requêtes GraphQL côté client
- `frontend/src/apolloClient.ts` - Configuration Apollo Client

## 🐛 Dépannage

### Erreur de connexion à la base de données
- Vérifier les paramètres dans `.env`
- S'assurer que MySQL est en cours d'exécution
- Exécuter `php artisan migrate`

### Erreur GraphQL
- Vérifier le schéma GraphQL
- Consulter les logs : `storage/logs/laravel.log`
- Utiliser GraphQL Playground pour tester les requêtes

### Erreur CORS
- Vérifier la configuration CORS dans `config/cors.php`
- S'assurer que l'URL du frontend est autorisée

## 📦 Déploiement

### Avec Heroku

```bash
heroku create
heroku addons:create cleardb:ignite
git push heroku main
heroku run php artisan migrate
```

### Avec Docker

```bash
docker build -t immo-app .
docker run -p 8000:8000 immo-app
```

## 📄 Licence

MIT

## 👥 Support

Pour toute question ou problème, veuillez créer une issue.
