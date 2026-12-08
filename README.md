# TechLap — Site E-commerce d'Ordinateurs Portables
## Guide de déploiement & mise en ligne

---

## 📁 Structure du projet

```
techlap/
├── index.html          ← Page d'accueil
├── catalogue.html      ← Catalogue avec filtres avancés
├── produit.html        ← Fiche produit détaillée
├── panier.html         ← Panier & checkout multi-étapes
├── promotions.html     ← Page promotions & codes promo
├── contact.html        ← Formulaire contact + FAQ
├── a-propos.html       ← Page À propos + équipe
├── favoris.html        ← Liste de souhaits
├── compte.html         ← Connexion / Inscription
├── css/
│   └── style.css       ← Styles globaux
└── js/
    ├── app.js          ← Logique globale + données produits
    └── layout.js       ← Navbar & footer partagés
```

---

## 🚀 Options d'hébergement recommandées

### Option 1 — Netlify (Recommandé, Gratuit)
1. Créez un compte sur https://netlify.com
2. Glissez-déposez le dossier `techlap/` dans le dashboard
3. Votre site est en ligne en 30 secondes !
4. URL gratuite : `votre-nom.netlify.app`

### Option 2 — GitHub Pages (Gratuit)
1. Créez un compte GitHub sur https://github.com
2. Créez un nouveau dépôt public
3. Uploadez tous les fichiers
4. Allez dans Settings > Pages > Source: main branch
5. URL : `votre-username.github.io/techlap`

### Option 3 — Vercel (Gratuit, rapide)
1. Compte sur https://vercel.com
2. Importez depuis GitHub ou uploadez directement
3. Déploiement automatique

### Option 4 — Hébergement Marocain
- **OVH Maroc** : https://www.ovh.ma — Hébergement mutualisé dès 30 MAD/mois
- **IONOS** : https://www.ionos.fr — Plans abordables
- **Mtx.ma** : Hébergeur local marocain

---

## 🌐 Nom de domaine

### Acheter votre domaine .ma
- **ANRT (officiel)** : https://www.anrt.ma — Registrar officiel .ma
- **OVH** : https://www.ovh.ma/domaines/ — `.ma` dès ~180 MAD/an
- **GoDaddy** : https://godaddy.com — `.com` dès ~100 MAD/an

### Domaines recommandés
- `techlap.ma` (idéal pour le Maroc)
- `techlap.com`
- `tech-lap.ma`

### Lier votre domaine à Netlify
1. Achetez votre domaine
2. Dans Netlify : Site Settings > Domain Management > Add custom domain
3. Modifiez les DNS chez votre registrar :
   - CNAME `www` → `votre-site.netlify.app`
   - A record `@` → IP Netlify

---

## 🔧 Personnalisation

### Modifier les produits
Ouvrez `js/app.js` et modifiez le tableau `PRODUCTS` :
```javascript
{
  id: 1,
  brand: 'Apple',
  name: 'MacBook Pro 16"',
  price: 24999,
  oldPrice: 27999,    // null si pas de promo
  badge: 'new',       // 'new', 'hot', 'sale', ou ''
  category: 'pro',    // 'gaming', 'pro', 'ultrabook', 'budget'
  emoji: '💻',
  specs: ['Spec 1', 'Spec 2', 'Spec 3', 'Spec 4'],
  // ...
}
```

### Modifier le nom et les couleurs
Dans `css/style.css`, modifiez les variables CSS :
```css
:root {
  --accent: #4F6EF7;    /* Couleur principale */
  --accent2: #7C3AED;   /* Couleur secondaire */
  --accent3: #06d6a0;   /* Couleur accent */
}
```

### Modifier les coordonnées
Cherchez et remplacez dans tous les fichiers HTML :
- `+212 522 000 000` → votre numéro
- `hello@techlap.ma` → votre email
- `123 Boulevard Mohammed V, Casablanca` → votre adresse
- `TechLap` → votre nom de boutique

---

## 💳 Intégration paiement réel (Étape suivante)

Pour un vrai système de paiement au Maroc :

### CMI (Centre Monétique Interbancaire)
- Le gateway de paiement officiel au Maroc
- Compatible Visa, Mastercard, cartes marocaines
- Contact : https://www.cmi.co.ma
- Intégration via API REST ou plugin

### PayDunya
- Alternative simple avec API
- https://paydunya.com

### Stripe (cartes internationales)
- https://stripe.com/fr
- SDK JavaScript disponible

---

## 🔒 Sécurité SSL

- Netlify/Vercel/GitHub Pages fournissent HTTPS **gratuitement**
- Pour hébergement mutualisé : Let's Encrypt (gratuit) via cPanel

---

## 📧 Formulaire de contact (envoi d'emails réel)

Pour que le formulaire contact envoie de vrais emails, utilisez :

### Formspree (Gratuit jusqu'à 50 emails/mois)
1. Créez un compte sur https://formspree.io
2. Créez un formulaire et copiez l'endpoint
3. Dans `contact.html`, remplacez la fonction `submitForm()` :
```javascript
async function submitForm() {
  const response = await fetch('https://formspree.io/f/VOTRE_ID', {
    method: 'POST',
    body: JSON.stringify({ name, email, message }),
    headers: { 'Content-Type': 'application/json' }
  });
  if(response.ok) { /* succès */ }
}
```

---

## 📊 Analytics (optionnel)

Ajoutez Google Analytics dans chaque `<head>` :
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXX');
</script>
```

---

**Bon lancement ! 🚀**
Pour toute question, n'hésitez pas à revenir.
