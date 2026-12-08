/* =============================================
   TechLap — Shared Layout Components
   ============================================= */

function renderNavbar() {
  return `
  <nav class="navbar">
    <a href="index.html" class="logo">Tech<span>Lap</span></a>
    <ul class="nav-links">
      <li><a href="index.html">Accueil</a></li>
      <li><a href="catalogue.html">Catalogue</a></li>
      <li><a href="promotions.html">Promotions</a></li>
      <li><a href="a-propos.html">À propos</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <div class="nav-actions">
      <button class="nav-icon-btn" onclick="location.href='favoris.html'" title="Mes favoris">🤍</button>
      <button class="nav-icon-btn" onclick="location.href='panier.html'" title="Panier">
        🛒
        <span class="cart-badge" id="cartBadge" style="display:none">0</span>
      </button>
      <a href="compte.html" class="btn-primary btn-sm">Mon compte</a>
    </div>
  </nav>`;
}

function renderFooter() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-logo">Tech<span style="color:var(--accent)">Lap</span></div>
          <p class="footer-desc">Votre partenaire de confiance pour l'achat d'ordinateurs portables premium au Maroc. Qualité, rapidité, expertise depuis 2018.</p>
          <div class="social-links" style="margin-top:1.25rem">
            <a href="#" class="social-btn" title="Facebook">📘</a>
            <a href="#" class="social-btn" title="Instagram">📷</a>
            <a href="#" class="social-btn" title="Twitter">🐦</a>
            <a href="#" class="social-btn" title="LinkedIn">💼</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Boutique</h4>
          <ul>
            <li><a href="catalogue.html">Tous les PC portables</a></li>
            <li><a href="catalogue.html?cat=gaming">Gaming</a></li>
            <li><a href="catalogue.html?cat=pro">Professionnel</a></li>
            <li><a href="catalogue.html?cat=ultrabook">Ultrabook</a></li>
            <li><a href="catalogue.html?cat=budget">Budget</a></li>
            <li><a href="promotions.html">Promotions</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="compte.html">Mon compte</a></li>
            <li><a href="panier.html">Mon panier</a></li>
            <li><a href="favoris.html">Mes favoris</a></li>
            <li><a href="contact.html">Suivi commande</a></li>
            <li><a href="contact.html">Garantie & SAV</a></li>
            <li><a href="contact.html">FAQ</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Légal</h4>
          <ul>
            <li><a href="#">CGV</a></li>
            <li><a href="#">Politique de confidentialité</a></li>
            <li><a href="#">Mentions légales</a></li>
            <li><a href="#">Cookies</a></li>
          </ul>
          <div style="margin-top:1.5rem">
            <h4>Contact</h4>
            <p style="font-size:13px;color:var(--muted);line-height:1.8">
              📞 +212 522 000 000<br>
              ✉️ hello@techlap.ma<br>
              📍 Casablanca, Maroc
            </p>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 TechLap. Tous droits réservés. Fait avec ❤️ au Maroc.</p>
        <div style="display:flex;gap:12px;align-items:center">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 16'%3E%3Crect width='50' height='16' rx='3' fill='%23252525'/%3E%3Ctext x='25' y='11' text-anchor='middle' fill='%23fff' font-size='7' font-family='sans-serif'%3EVISA%3C/text%3E%3C/svg%3E" style="height:20px;opacity:0.5" alt="Visa">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 16'%3E%3Crect width='50' height='16' rx='3' fill='%23252525'/%3E%3Ctext x='25' y='11' text-anchor='middle' fill='%23fff' font-size='6' font-family='sans-serif'%3EMasterCard%3C/text%3E%3C/svg%3E" style="height:20px;opacity:0.5" alt="Mastercard">
          <span style="font-size:11px;color:var(--muted)">Paiement sécurisé SSL</span>
        </div>
      </div>
    </div>
  </footer>`;
}

// Inject layout into page
document.addEventListener('DOMContentLoaded', () => {
  const navPlaceholder = document.getElementById('navbar');
  if (navPlaceholder) navPlaceholder.outerHTML = renderNavbar();

  const footerPlaceholder = document.getElementById('footer');
  if (footerPlaceholder) footerPlaceholder.outerHTML = renderFooter();
});
