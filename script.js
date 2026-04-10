const productsData = [
  { id: 1, name: "Robe Adora Élégance", price: 8000, category: "Femme", rating: 4.5, promo: true, image: "images/adora 1.jpeg", comments: ["Coupe raffinée et très confortable", "Parfaite pour les soirées habillées"] },
  { id: 2, name: "Combinaison Adora Satinée", price: 8500, category: "Femme", rating: 4.6, promo: false, image: "images/aDORA 2.jpeg", comments: ["Tissu satiné luxe", "Effet glamour immédiat"] },
  { id: 3, name: "Robe Adora Glamour", price: 9000, category: "Femme", rating: 4.7, promo: true, image: "images/ADORA 3.jpeg", comments: ["Look élégant et raffiné", "Idéale pour toutes occasions"] },
  { id: 4, name: "Ensemble Adora Chic", price: 9500, category: "Femme", rating: 4.6, promo: false, image: "images/ADORA 4.jpeg", comments: ["Stylé et moderne", "Couleurs très harmonieuses"] },
  { id: 5, name: "Robe Adora Prestige", price: 10000, category: "Femme", rating: 4.8, promo: true, image: "images/ADORA 5.jpeg", comments: ["Finition premium", "Très belle silhouette"] },
  { id: 6, name: "Robe Adora Fleur", price: 10500, category: "Femme", rating: 4.4, promo: false, image: "images/ADORA 6.jpeg", comments: ["Romantique et chic", "Détails floraux délicats"] },
  { id: 7, name: "Robe Adora Satin Love", price: 11000, category: "Femme", rating: 4.7, promo: true, image: "images/ADORA 7.jpeg", comments: ["Tissu doux et sensuel", "Flatte la silhouette"] },
  { id: 8, name: "Robe Adora Lumière", price: 11500, category: "Femme", rating: 4.5, promo: false, image: "images/ADORA 8.jpeg", comments: ["Éclat naturel", "Confort et élégance" ] },
  { id: 9, name: "Robe Adora Nuit", price: 12000, category: "Femme", rating: 4.9, promo: true, image: "images/ADORA 9.jpeg", comments: ["Ultra sophistiquée", "Très classe pour une sortie nocturne"] },
  { id: 10, name: "Robe Adora Luxe", price: 12500, category: "Femme", rating: 4.8, promo: false, image: "images/ADORA 10.jpeg", comments: ["Luxe discret", "Taille parfaitement ajustée"] },
  { id: 11, name: "Ensemble Collection Raffiné", price: 8000, category: "Femme", rating: 4.5, promo: true, image: "images/collection 1.jpeg", comments: ["Travaillé avec soin", "Très élégant pour le bureau ou la fête"] },
  { id: 12, name: "Robe Collection Élégance", price: 8500, category: "Femme", rating: 4.4, promo: false, image: "images/collection 2.jpeg", comments: ["Sobriété chic", "Coupe flatteuse"] },
  { id: 13, name: "Combinaison Collection Charme", price: 9000, category: "Femme", rating: 4.6, promo: true, image: "images/collection 3.jpeg", comments: ["Charme discret", "Idéal pour un dîner" ] },
  { id: 14, name: "Robe Collection Soirée", price: 9500, category: "Femme", rating: 4.5, promo: false, image: "images/collection 4.jpeg", comments: ["Parfaite en soirée", "Tissu doux au toucher"] },
  { id: 15, name: "Ensemble Collection Prestige", price: 10000, category: "Femme", rating: 4.7, promo: true, image: "images/collection 6.jpeg", comments: ["Élégance assurée", "Coupe haut de gamme"] },
  { id: 16, name: "Robe Collection Couture", price: 10500, category: "Femme", rating: 4.6, promo: false, image: "images/collection 7.jpeg", comments: ["Silhouette impeccable", "Look très couture"] },
  { id: 17, name: "Robe Séduction Carmin", price: 11000, category: "Femme", rating: 4.8, promo: true, image: "images/SEXY 1.jpeg", comments: ["Sublime et audacieuse", "Couleur très forte"] },
  { id: 18, name: "Robe Séduction Noire", price: 11500, category: "Femme", rating: 4.7, promo: false, image: "images/SEXY 2.jpeg", comments: ["Chic et mystérieuse", "Très glamour"] },
  { id: 19, name: "Robe Séduction Étoilée", price: 12000, category: "Femme", rating: 4.9, promo: true, image: "images/SEXY 3.jpeg", comments: ["Look de star", "Brille à chaque occasion"] },
  { id: 20, name: "Robe Séduction Velours", price: 12500, category: "Femme", rating: 4.5, promo: false, image: "images/SEXY 4.jpeg", comments: ["Texture luxueuse", "Style très féminin"] },
  { id: 21, name: "Robe Séduction Diamant", price: 13000, category: "Femme", rating: 4.8, promo: true, image: "images/SEXY 5.jpeg", comments: ["Magnifique détail", "Excellente tenue"] },
  { id: 22, name: "Robe Séduction Nuit", price: 13500, category: "Femme", rating: 4.6, promo: false, image: "images/SEXY 6.jpeg", comments: ["Effet très sensuel", "Coupe sexy et raffinée"] },
  { id: 23, name: "Robe Séduction Élixir", price: 14000, category: "Femme", rating: 4.7, promo: true, image: "images/SEXY 7.jpeg", comments: ["Style luxueux", "Valeur exceptionnelle"] },
  { id: 24, name: "Robe Séduction Mystique", price: 8000, category: "Femme", rating: 4.5, promo: false, image: "images/SEXY 8.jpeg", comments: ["Romantique et irrésistible", "Très bien finie"] },
  { id: 25, name: "Robe Cocktail Chic", price: 9000, category: "Femme", rating: 4.2, promo: false, image: "images/WhatsApp Image 2026-04-10 at 11.44.34.jpeg", comments: ["Parfaite pour un cocktail", "Coupe moderne"] },
  { id: 26, name: "Robe Satin Chic", price: 9500, category: "Femme", rating: 4.1, promo: false, image: "images/WhatsApp Image 2026-04-10 at 11.44.37.jpeg", comments: ["Satin doux et brillant", "Style chic et féminin"] },
  { id: 27, name: "Pull Homme Urbain", price: 8000, category: "Homme", rating: 4.4, promo: false, image: "IMAGE 2/PULL.jpeg", comments: ["Pull très doux", "Style moderne et sobre"] },
  { id: 28, name: "T-shirt Homme Noir Côte", price: 8300, category: "Homme", rating: 4.5, promo: true, image: "IMAGE 2/T SHIRT 1.jpeg", comments: ["Parfait pour le quotidien", "Coupe bien ajustée"] },
  { id: 29, name: "T-shirt Homme Blanc Chic", price: 8500, category: "Homme", rating: 4.3, promo: false, image: "IMAGE 2/T SHIRT 2.jpeg", comments: ["Léger et frais", "Excellent maintien"] },
  { id: 30, name: "T-shirt Homme Bleu Ciel", price: 8600, category: "Homme", rating: 4.4, promo: false, image: "IMAGE 2/T SHIRT 3.jpeg", comments: ["Très élégant", "Couleur facile à porter"] },
  { id: 31, name: "Ensemble Homme Noir Raffiné", price: 9000, category: "Homme", rating: 4.7, promo: true, image: "IMAGE 2/COMPLET HOMME SHOOT T-SHIRT  COULEUR NOIR.jpeg", comments: ["Ensemble très chic", "Parfait pour une sortie stylée"] },
  { id: 32, name: "Ensemble Homme Noir Sport", price: 9200, category: "Homme", rating: 4.5, promo: false, image: "IMAGE 2/COMPLET HOMME SHOOT T-SHIRT COULEUR BLEU CIEL.jpeg", comments: ["Confort maximal", "Look sportif chic"] },
  { id: 33, name: "Ensemble Homme Orange Moderne", price: 9400, category: "Homme", rating: 4.6, promo: false, image: "IMAGE 2/COMPLET HOMME SHOOT T-SHIRT COULEUR ORANGE .jpeg", comments: ["Très tendance", "Bonne qualité"] },
  { id: 34, name: "Ensemble Homme Vert Distinction", price: 9800, category: "Homme", rating: 4.6, promo: true, image: "IMAGE 2/COMPLET HOMME SHOOT T-SHIRT COULEUR VERTE.jpeg", comments: ["Couleur originale", "Excellent confort"] },
  { id: 35, name: "Ensemble Homme Noir Classique", price: 10000, category: "Homme", rating: 4.5, promo: false, image: "IMAGE 2/COMPLET HOMME CHEMISE MANCHE COURTES SHOOT COULEUR NOIR.jpeg", comments: ["Classique et élégant", "Très bien fini"] }
];

const bannerImage = "images/AFFICHE.jpeg";
const bannerImageHomme = "IMAGE 2/AFFICHE 2.jpeg";
const whatsappNumber = "2250153835152";
let cart = [];
let orders = [];
let currentCategory = "Tous";
let searchTerm = "";
let trackId = "";
let trackedOrder = null;

loadState();

function saveState() {
  localStorage.setItem("adorachouCart", JSON.stringify(cart));
  localStorage.setItem("adorachouOrders", JSON.stringify(orders));
}

function loadState() {
  const storedCart = localStorage.getItem("adorachouCart");
  const storedOrders = localStorage.getItem("adorachouOrders");
  if (storedCart) cart = JSON.parse(storedCart);
  if (storedOrders) orders = JSON.parse(storedOrders);
}

function renderApp() {
  const app = document.getElementById("app");
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchTerm = searchInput.value;
  }
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filtered = productsData.filter(p => {
    const matchSearch =
      normalizedSearch === "" ||
      p.name.toLowerCase().includes(normalizedSearch) ||
      p.category.toLowerCase().includes(normalizedSearch) ||
      p.comments.some(comment => comment.toLowerCase().includes(normalizedSearch));
    const matchCat = currentCategory === "Tous" || p.category === currentCategory;
    return matchSearch && matchCat;
  });

  const subtotal = cart.reduce((a, b) => a + b.price, 0);
  const discount = subtotal * 0.1;
  const deliveryFee = 2000;
  const total = subtotal - discount + deliveryFee;

  app.innerHTML = `
        <div class="min-h-screen bg-gray-100">
          <header class="bg-orange-500 text-white p-4 flex flex-col md:flex-row items-center justify-between gap-3">
            <div class="flex items-center gap-2 text-xl font-bold">
              <i class="fas fa-store"></i> Adorachou Boutique
            </div>
            <div class="flex gap-2 w-full md:w-1/2">
              <input type="text" placeholder="Rechercher un produit..." value="${searchTerm}" oninput="searchTerm = this.value; renderApp();" class="w-full px-3 py-2 border rounded-md" />
              <button type="button" onclick="renderApp()" class="bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded-md"><i class="fas fa-search"></i></button>
            </div>
            <div class="flex items-center gap-3">
              <a href="https://wa.me/${whatsappNumber}?text=Bonjour%20je%20veux%20discuter%20avec%20Adorachou%20Boutique" target="_blank" class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md flex items-center gap-2">
                <i class="fas fa-comments"></i> Compte
              </a>
              <i class="fas fa-shopping-cart text-lg"></i>
              <span class="font-bold">${cart.length}</span>
            </div>
          </header>

          <div class="relative overflow-hidden rounded-xl shadow-lg my-4 max-w-7xl mx-auto banner-scroll">
            <img src="${encodeURI(currentCategory === 'Homme' ? bannerImageHomme : bannerImage)}" alt="Bannière Adorachou Boutique" class="w-full h-56 object-cover" />
            <div class="absolute inset-0 bg-black/30"></div>
            <div class="absolute inset-0 flex items-center justify-center px-4">
              <div class="text-center text-white">
                <h1 class="text-3xl md:text-4xl font-bold">Adorachou Boutique</h1>
                <p class="mt-2 text-sm md:text-base">Collection Adora • Sexy • Mode</p>
              </div>
            </div>
          </div>

          <div class="flex gap-2 p-3 overflow-x-auto bg-white">
            ${["Tous", "Femme", "Homme"].map(cat => `<button onclick="currentCategory = '${cat}'; renderApp();" class="px-4 py-2 rounded-md ${currentCategory === cat ? 'bg-orange-500 text-white' : 'bg-gray-200'}">${cat}</button>`).join('')}
          </div>

          <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
            <div class="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              ${filtered.map(product => `
                <div class="bg-white rounded-xl shadow hover:shadow-lg p-3">
                  <img src="${encodeURI(product.image)}" alt="${product.name}" class="w-full h-40 object-cover rounded" />
                  <h2 class="font-semibold mt-2">${product.name}</h2>
                  <div class="flex items-center gap-1 text-yellow-500"><i class="fas fa-star"></i> ${product.rating}</div>
                  ${product.promo ? '<p class="text-red-500 font-bold">PROMO -10%</p>' : ''}
                  <p class="font-bold">${product.price.toLocaleString()} FCFA</p>
                  <div class="mt-2 text-sm text-gray-600 space-y-1">
                    ${product.comments.map(comment => `<p>• ${comment}</p>`).join('')}
                  </div>
                  <button onclick="addToCart({id: ${product.id}, name: '${product.name}', price: ${product.price}, category: '${product.category}', rating: ${product.rating}, promo: ${product.promo}, image: '${product.image}'})" class="w-full mt-2 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md">Ajouter au panier</button>
                </div>
              `).join('')}
            </div>

            <div class="bg-white p-3 rounded-xl shadow h-fit">
              <h2 class="font-bold flex items-center gap-2 mb-3"><i class="fas fa-shopping-cart"></i> Panier</h2>
              ${cart.length === 0 ? '<p class="text-gray-500">Vide</p>' : `
                <div>
                  ${cart.map((item, i) => `
                    <div class="flex justify-between border-b py-1">
                      <span>${item.name}</span>
                      <button onclick="removeFromCart(${i})" class="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"><i class="fas fa-trash"></i></button>
                    </div>
                  `).join('')}
                  <hr class="my-2" />
                  <p>Sous-total: ${subtotal.toLocaleString()} FCFA</p>
                  <p>Réduction: -${discount.toLocaleString()} FCFA</p>
                  <p>Livraison: ${deliveryFee.toLocaleString()} FCFA</p>
                  <p class="font-bold">Total: ${total.toLocaleString()} FCFA</p>
                  <button onclick="createOrder(${total})" class="w-full mt-2 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md font-bold">Confirmer la commande</button>
                  <a href="https://wa.me/${whatsappNumber}?text=Bonjour%20je%20veux%20commander%20chez%20Adorachou%20Boutique" target="_blank" class="block w-full mt-3 bg-green-500 hover:bg-green-600 text-white py-2 rounded-md text-center font-bold"><i class="fas fa-comments"></i> Commander WhatsApp</a>
                </div>
              `}
              <div class="mt-3">
                <h3 class="font-semibold flex items-center gap-2 mb-2"><i class="fas fa-box"></i> Suivi de commande</h3>
                <input type="text" id="trackId" placeholder="Entrer votre ID de commande" value="${trackId}" oninput="trackId = this.value" class="w-full px-3 py-2 border rounded-md mb-2" />
                <button type="button" onclick="trackOrder()" class="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md font-bold mb-2">Suivre</button>
                ${trackedOrder ? `<button type="button" onclick="clearTrackedOrder()" class="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-md font-bold mb-2">Effacer le suivi</button>` : ''}
                <div id="trackResult">
                  ${trackedOrder ? `
                    <div class="mt-2 text-sm bg-gray-100 p-2 rounded">
                      <p><b>ID:</b> ${trackedOrder.id}</p>
                      <p><b>Statut:</b> ${trackedOrder.status}</p>
                      <p><b>Total:</b> ${trackedOrder.total.toLocaleString()} FCFA</p>
                    </div>
                  ` : ''}
                </div>
              </div>
            </div>
          </div>

          <footer class="bg-black text-white text-center p-4 mt-6">
            <p>Adorachou Boutique - Daloa | Livraison CI 2000 FCFA</p>
            <p>Orange Money • MTN Money • Moov Money • Wave</p>
          </footer>
        </div>
      `;
}

function addToCart(product) {
  cart.push(product);
  saveState();
  renderApp();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveState();
  renderApp();
}

function createOrder(total) {
  if (cart.length === 0) return;
  const orderId = "ORD" + Date.now();
  orders.push({ id: orderId, items: cart, total: total, status: "En préparation" });
  cart = [];
  saveState();
  alert("Commande confirmée ! Votre ID: " + orderId);
  renderApp();
}

function trackOrder() {
  trackedOrder = orders.find(o => o.id === trackId) || null;
  renderApp();
}

function clearTrackedOrder() {
  trackId = "";
  trackedOrder = null;
  renderApp();
}

renderApp();
