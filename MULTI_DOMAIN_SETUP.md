# Multi-Domain Setup Guide

Cette documentation explique comment configurer et utiliser le système de sites web personnalisés par agence.

## 🌐 Concepts

### Approches Supportées

La plateforme supporte 3 approches pour les sites web des agences :

#### 1. **Sous-domaine Dynamique** (Recommandé)
```
agence1.immosaas.com
agence2.immosaas.com
agence3.immosaas.com
```

**Avantages :**
- Facile à configurer
- Pas besoin de configuration DNS
- Scalable pour de nombreuses agences
- Gratuit

#### 2. **Domaine Personnalisé**
```
www.agence1.fr
www.agence2.fr
www.agence3.fr
```

**Avantages :**
- Marque personnelle
- Meilleur pour le SEO
- Plus professionnel

**Configuration :**
- L'agence achète son domaine
- Configure un CNAME DNS pointant vers `immosaas.com`

#### 3. **Chemin URL**
```
immosaas.com/agence1
immosaas.com/agence2
```

**Avantages :**
- Pas de configuration DNS
- Simple

**Inconvénients :**
- Moins professionnel
- Partage de domaine

## 🔧 Configuration Technique

### Backend - Détection du Domaine

Le middleware `DetectAgency` détecte automatiquement l'agence à partir du domaine :

```php
// app/Http/Middleware/DetectAgency.php

// 1. Vérifie le domaine personnalisé
$agency = Agency::where('domain', $host)->first();

// 2. Vérifie le sous-domaine
if (!$agency) {
    $subdomain = explode('.', $host)[0];
    $agency = Agency::where('subdomain', $subdomain)->first();
}
```

### Frontend - Récupération de l'Agence

Le hook `useAgency()` récupère les informations de l'agence :

```typescript
// frontend/src/hooks/useAgency.ts

export function useAgency() {
  const { data, loading, error } = useQuery(AGENCY_BY_DOMAIN_QUERY);
  return {
    agency: data?.agencyByDomain || null,
    loading,
    error,
  };
}
```

## 📋 Fonctionnalités Implémentées

### 1. **Détection Automatique**
- ✅ Détecte le sous-domaine ou domaine personnalisé
- ✅ Charge les informations de l'agence
- ✅ Applique le branding personnalisé

### 2. **Branding Dynamique**
- ✅ Logo personnalisé
- ✅ Couleurs personnalisées (primaire, secondaire)
- ✅ Informations de contact
- ✅ Paramètres personnalisés

### 3. **Pages Publiques**
- ✅ **PublicHome** - Accueil avec listing des propriétés
- ✅ **PublicPropertyDetail** - Détails d'une propriété
- ✅ **ContactForm** - Formulaire de contact pour les leads

### 4. **Gestion des Domaines**
- ✅ Page **AgencyDomains** pour configurer les domaines
- ✅ Mutation GraphQL pour mettre à jour les domaines
- ✅ Validation de l'unicité des domaines

## 🚀 Utilisation

### Pour les Agences

#### 1. **Configurer un Sous-domaine**

1. Aller à `/domains` dans le tableau de bord
2. Entrer un sous-domaine (ex: "myagency")
3. Cliquer sur "Update Domain"
4. Le site sera accessible à `myagency.immosaas.com`

#### 2. **Configurer un Domaine Personnalisé**

1. Acheter un domaine (ex: myagency.fr)
2. Aller à `/domains` dans le tableau de bord
3. Entrer le domaine (ex: myagency.fr)
4. Configurer le DNS CNAME :
   ```
   Nom: @
   Type: CNAME
   Valeur: immosaas.com
   ```
5. Cliquer sur "Update Domain"
6. Le site sera accessible à `myagency.fr`

### Pour les Clients

Les clients visitent simplement le site de l'agence :
- `agence1.immosaas.com` - Voir les propriétés de l'agence 1
- `agence2.immosaas.com` - Voir les propriétés de l'agence 2
- Remplir le formulaire de contact pour créer un lead

## 🎨 Personnalisation du Branding

### Configurer les Couleurs

Les couleurs sont stockées dans `agency.settings` :

```json
{
  "primaryColor": "#3B82F6",
  "secondaryColor": "#1F2937",
  "accentColor": "#10B981"
}
```

### Ajouter le Logo

1. Uploader le logo dans les paramètres de l'agence
2. Le logo s'affiche automatiquement dans l'en-tête

### Personnaliser les Informations

Les informations affichées sur le site public :
- Nom de l'agence
- Adresse
- Téléphone
- Email
- Site web
- Logo

## 📊 Architecture des Données

### Table `agencies`

```sql
CREATE TABLE agencies (
    id INT PRIMARY KEY,
    name VARCHAR(255),
    domain VARCHAR(255) UNIQUE,      -- Domaine personnalisé
    subdomain VARCHAR(255) UNIQUE,   -- Sous-domaine
    email VARCHAR(255),
    phone VARCHAR(20),
    address VARCHAR(255),
    city VARCHAR(100),
    logo VARCHAR(255),
    settings JSON,                   -- Couleurs, paramètres
    status ENUM('active', 'suspended', 'blocked'),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

## 🔐 Sécurité

### Isolation des Données

Chaque agence ne voit que ses propres propriétés et leads :

```graphql
query PublicProperties($agencyId: ID) {
  publicProperties(agencyId: $agencyId) {
    # Retourne seulement les propriétés de cette agence
  }
}
```

### Authentification

- Les pages publiques sont accessibles sans authentification
- Les pages d'administration nécessitent une authentification
- Les rôles contrôlent l'accès aux fonctionnalités

## 📈 Cas d'Usage

### Scénario 1 : Agence avec Sous-domaine

```
1. Agence "Dupont Immobilier" crée un compte
2. Configure le sous-domaine "dupont"
3. Site accessible à dupont.immosaas.com
4. Ajoute 50 propriétés
5. Les clients visitent dupont.immosaas.com
6. Remplissent le formulaire de contact
7. Les leads sont assignés à l'agence
```

### Scénario 2 : Agence avec Domaine Personnalisé

```
1. Agence "Maison & Vous" crée un compte
2. Achète le domaine maisonetous.fr
3. Configure le CNAME DNS
4. Configure le domaine dans ImmoSaaS
5. Site accessible à maisonetous.fr
6. Meilleur référencement SEO
7. Marque personnelle
```

## 🐛 Dépannage

### Le site ne s'affiche pas

**Problème :** Le sous-domaine n'est pas reconnu

**Solution :**
1. Vérifier que le sous-domaine est configuré dans `/domains`
2. Attendre quelques minutes pour la propagation DNS
3. Vider le cache du navigateur

### Le domaine personnalisé ne fonctionne pas

**Problème :** Le CNAME DNS n'est pas configuré correctement

**Solution :**
1. Vérifier la configuration DNS chez le registrar
2. S'assurer que le CNAME pointe vers `immosaas.com`
3. Attendre 24-48h pour la propagation DNS

### Les couleurs ne s'appliquent pas

**Problème :** Les paramètres de branding ne sont pas sauvegardés

**Solution :**
1. Aller dans Settings
2. Mettre à jour les couleurs
3. Sauvegarder les paramètres
4. Rafraîchir le site public

## 📚 Fichiers Clés

```
app/
  Http/Middleware/DetectAgency.php       # Détection du domaine
  GraphQL/
    Queries/GetAgencyByDomain.php        # Query GraphQL
    Mutations/UpdateAgencyDomain.php     # Mutation GraphQL

frontend/src/
  hooks/useAgency.ts                     # Hook pour récupérer l'agence
  pages/
    PublicHome.tsx                       # Page d'accueil publique
    PublicPropertyDetail.tsx             # Détails d'une propriété
    AgencyDomains.tsx                    # Gestion des domaines
  components/
    PropertyCard.tsx                     # Carte de propriété
    ContactForm.tsx                      # Formulaire de contact
```

## 🎯 Prochaines Étapes

- [ ] Ajouter des templates de site web personnalisables
- [ ] Intégrer Google Analytics par agence
- [ ] Ajouter des filtres de recherche avancés
- [ ] Implémenter la pagination
- [ ] Ajouter un système de notation
- [ ] Intégrer les réseaux sociaux
