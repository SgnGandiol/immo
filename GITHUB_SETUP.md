# 🚀 Publier ImmoSaaS sur GitHub

## Étape 1 : Créer un Dépôt GitHub

### Via l'Interface Web

1. Allez sur https://github.com/new
2. Remplissez les informations :
   - **Repository name** : `immo-laravel-graphql` (ou votre nom)
   - **Description** : `Complete Real Estate SaaS Platform with Laravel, GraphQL, and React`
   - **Visibility** : Public (ou Private selon vos préférences)
   - **Initialize this repository with** : Laissez vide
3. Cliquez sur **Create repository**

### Résultat
Vous obtiendrez une URL comme : `https://github.com/votre-username/immo-laravel-graphql.git`

---

## Étape 2 : Configurer Git Localement

### 2.1 Initialiser le dépôt Git

```bash
cd /chemin/vers/immo-laravel-graphql

# Initialiser git
git init

# Ajouter tous les fichiers
git add .

# Créer le premier commit
git commit -m "Initial commit: ImmoSaaS - Complete Real Estate Platform"
```

### 2.2 Ajouter le dépôt distant

```bash
# Remplacer votre-username par votre nom d'utilisateur GitHub
git remote add origin https://github.com/votre-username/immo-laravel-graphql.git

# Vérifier que le remote est bien configuré
git remote -v
```

### 2.3 Renommer la branche (si nécessaire)

```bash
# Renommer master en main (convention GitHub actuelle)
git branch -M main
```

### 2.4 Pousser le code

```bash
# Pousser le code vers GitHub
git push -u origin main
```

---

## Étape 3 : Configurer le .gitignore

Créez un fichier `.gitignore` pour éviter de committer les fichiers sensibles :

```bash
cat > .gitignore << 'EOF'
# Environment variables
.env
.env.local
.env.*.local

# Dependencies
node_modules/
vendor/
composer.lock
package-lock.json

# Build outputs
dist/
build/
frontend/dist/

# IDE
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store

# Logs
storage/logs/
*.log

# Cache
storage/cache/
bootstrap/cache/

# Temporary files
*.tmp
.env.backup

# OS
.DS_Store
Thumbs.db

# Database
*.sqlite
*.sqlite3

# Node
npm-debug.log
yarn-error.log

# Laravel
storage/
bootstrap/cache/
EOF

# Ajouter le .gitignore
git add .gitignore
git commit -m "Add .gitignore"
git push
```

---

## Étape 4 : Créer un README.md pour GitHub

Le README.md est déjà dans le projet, mais vous pouvez l'améliorer :

```bash
# Vérifier le README
cat README.md

# Si vous voulez le modifier
nano README.md

# Puis committer
git add README.md
git commit -m "Update README"
git push
```

---

## Étape 5 : Ajouter des Branches de Développement

### Créer une branche de développement

```bash
# Créer une branche develop
git checkout -b develop

# Pousser la branche
git push -u origin develop

# Revenir à main
git checkout main
```

### Workflow recommandé

```
main (production)
  ↑
  ├─ develop (développement)
  │   ├─ feature/crm
  │   ├─ feature/visits
  │   └─ feature/payments
```

---

## Étape 6 : Configurer les Paramètres GitHub

### 6.1 Protéger la branche main

1. Allez sur votre dépôt GitHub
2. Settings → Branches
3. Cliquez sur "Add rule"
4. Branch name pattern : `main`
5. Cochez :
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass before merging
   - ✅ Require branches to be up to date before merging
6. Cliquez sur "Create"

### 6.2 Ajouter des Collaborateurs

1. Settings → Collaborators
2. Cliquez sur "Add people"
3. Entrez le username GitHub
4. Sélectionnez le rôle (Maintain, Push, Pull)

### 6.3 Configurer les Secrets (pour CI/CD)

1. Settings → Secrets and variables → Actions
2. Cliquez sur "New repository secret"
3. Ajoutez vos secrets :
   - `DB_PASSWORD`
   - `JWT_SECRET`
   - `MAIL_PASSWORD`
   - etc.

---

## Étape 7 : Ajouter des Workflows CI/CD (Optionnel)

### Créer un workflow de test automatique

```bash
mkdir -p .github/workflows
cat > .github/workflows/tests.yml << 'EOF'
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v3
    
    - name: Setup PHP
      uses: shivammathur/setup-php@v2
      with:
        php-version: '8.2'
        extensions: mbstring, xml, curl, zip
    
    - name: Install Composer dependencies
      run: composer install
    
    - name: Generate application key
      run: php artisan key:generate
    
    - name: Run tests
      run: php artisan test
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Install Node dependencies
      run: cd frontend && npm install
    
    - name: Build frontend
      run: cd frontend && npm run build
EOF

git add .github/workflows/tests.yml
git commit -m "Add CI/CD workflow"
git push
```

---

## Étape 8 : Ajouter un Badge README

Ajoutez un badge au README pour montrer le statut :

```markdown
# ImmoSaaS

[![Tests](https://github.com/votre-username/immo-laravel-graphql/workflows/Tests/badge.svg)](https://github.com/votre-username/immo-laravel-graphql/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Complete Real Estate SaaS Platform...
```

---

## Commandes Git Utiles

### Vérifier le statut

```bash
git status
```

### Voir l'historique

```bash
git log --oneline
```

### Créer une nouvelle branche pour une feature

```bash
git checkout -b feature/nouvelle-feature
# ... faire des modifications ...
git add .
git commit -m "Add nouvelle-feature"
git push -u origin feature/nouvelle-feature
```

### Fusionner une branche

```bash
git checkout main
git pull origin main
git merge feature/nouvelle-feature
git push origin main
```

### Annuler les derniers commits

```bash
# Voir les derniers commits
git log --oneline

# Revenir à un commit spécifique
git reset --hard <commit-hash>
git push -f origin main  # ⚠️ À utiliser avec prudence
```

---

## Structure du Dépôt GitHub

Après la publication, votre dépôt aura cette structure :

```
immo-laravel-graphql/
├── .github/
│   └── workflows/          # CI/CD workflows
├── app/                    # Code Laravel
├── database/               # Migrations
├── frontend/               # Code React
├── graphql/                # Schéma GraphQL
├── config/                 # Configuration
├── routes/                 # Routes
├── .gitignore              # Fichiers à ignorer
├── .env.example            # Exemple de configuration
├── composer.json           # Dépendances PHP
├── README.md               # Documentation
├── INSTALLATION.md         # Guide d'installation
├── QUICKSTART.md           # Démarrage rapide
└── docker-compose.yml      # Docker configuration
```

---

## Étape 9 : Créer des Releases

### Créer une Release

```bash
# Créer un tag
git tag -a v1.0.0 -m "Version 1.0.0 - Initial Release"

# Pousser le tag
git push origin v1.0.0
```

### Via GitHub

1. Allez sur votre dépôt
2. Cliquez sur "Releases"
3. Cliquez sur "Create a new release"
4. Remplissez :
   - Tag version : `v1.0.0`
   - Release title : `Version 1.0.0 - Initial Release`
   - Description : Notes de version
5. Cliquez sur "Publish release"

---

## Étape 10 : Ajouter une Licence

### Créer un fichier LICENSE

```bash
cat > LICENSE << 'EOF'
MIT License

Copyright (c) 2024 ImmoSaaS

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
EOF

git add LICENSE
git commit -m "Add MIT License"
git push
```

---

## Résumé des Commandes

```bash
# 1. Initialiser le dépôt
cd immo-laravel-graphql
git init

# 2. Ajouter les fichiers
git add .

# 3. Premier commit
git commit -m "Initial commit: ImmoSaaS"

# 4. Ajouter le remote GitHub
git remote add origin https://github.com/votre-username/immo-laravel-graphql.git

# 5. Renommer la branche
git branch -M main

# 6. Pousser le code
git push -u origin main
```

---

## Vérification Finale

Après avoir poussé le code, vérifiez sur GitHub :

- ✅ Tous les fichiers sont présents
- ✅ Le README s'affiche correctement
- ✅ Les branches sont créées
- ✅ Les workflows CI/CD fonctionnent
- ✅ Les secrets sont configurés

---

## 🎉 Votre projet est maintenant sur GitHub !

**Prochaines étapes :**

1. Partagez le lien du dépôt
2. Invitez des collaborateurs
3. Configurez les protections de branche
4. Mettez en place le CI/CD
5. Créez des releases régulières

---

## Ressources Utiles

- [GitHub Docs](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Actions](https://github.com/features/actions)
- [Semantic Versioning](https://semver.org)

---

**Besoin d'aide ? Consultez la documentation GitHub officielle ! 📚**
