<template>
  <main class="home-container">

    <div v-if="isSearchMode">
      <div class="search-header">
        <h2 class="section-title" style="margin: 0; border: none;">{{ pageTitle }}</h2>
        <button @click="clearFilters" class="btn-outline-blue">Limpiar Filtros</button>
      </div>
      
      <div v-if="displayedGames.length === 0" class="empty-state">
        No se encontraron juegos para esta búsqueda.
      </div>
      <div v-else class="games-grid">
        <div v-for="game in displayedGames" :key="game.id" class="game-card glass-effect" @click="goToDetail(game.id)">
          <div class="game-image" :style="{ backgroundImage: `url(${getGameImage(game)})` }">
            <span v-if="game.productType === 'abandonware'" class="badge-retro">Abandonware</span>
          </div>
          <div class="game-info">
            <h3>{{ game.title }}</h3>
            <p class="game-price" v-if="game.price > 0">${{ Number(game.price).toFixed(2) }}</p>
            <p class="game-price text-green" v-else>Gratis</p>
            <button class="btn-orange add-to-cart-btn" :class="{ 'btn-added': addedGames[game.id] }" @click.stop="handleAddToCart(game)">
              {{ addedGames[game.id] ? '¡Añadido!' : 'Añadir al carrito' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-else>
      
      <section class="hero-carousel" v-if="featuredGames.length > 0">
        <div class="carousel-inner">
          <div 
            v-for="(game, index) in featuredGames" 
            :key="'hero-'+game.id"
            class="hero-slide"
            :class="{ active: currentSlide === index }"
            :style="{ backgroundImage: `url(${getGameImage(game)})` }"
            @click="goToDetail(game.id)"
          >
            <div class="hero-overlay">
              <div class="hero-content">
                <span class="hero-tag">Destacado</span>
                <h2>{{ game.title }}</h2>
                <div class="hero-actions">
                  <span class="hero-price" v-if="game.price > 0">${{ Number(game.price).toFixed(2) }}</span>
                  <span class="hero-price text-green" v-else>Gratis</span>
                  <button class="btn-orange" @click.stop="handleAddToCart(game)">Añadir al carrito</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="carousel-indicators">
          <span 
            v-for="(_, index) in featuredGames" 
            :key="index" 
            class="dot" 
            :class="{ active: currentSlide === index }"
            @click="setSlide(index)"
          ></span>
        </div>
      </section>

      <section class="store-section" v-if="trendingGames.length > 0">
        <div class="section-header">
          <h2 class="section-title">Tendencias</h2>
          <span class="view-all" @click="goToCategory('Acción')">Ver todo ></span>
        </div>
        <div class="horizontal-scroll">
          <div v-for="game in trendingGames" :key="'trend-'+game.id" class="game-card glass-effect" @click="goToDetail(game.id)">
            <div class="game-image" :style="{ backgroundImage: `url(${getGameImage(game)})` }"></div>
            <div class="game-info">
              <h3>{{ game.title }}</h3>
              <p class="game-price">${{ Number(game.price).toFixed(2) }}</p>
              <button class="btn-orange add-to-cart-btn" :class="{ 'btn-added': addedGames[game.id] }" @click.stop="handleAddToCart(game)">
                {{ addedGames[game.id] ? '¡Añadido!' : 'Añadir al carrito' }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="store-section" v-if="abandonwareGames.length > 0">
        <div class="section-header">
          <h2 class="section-title">Joyas del Abandonware</h2>
          <span class="view-all" @click="goToCategory('Retro')">Ver todo ></span>
        </div>
        <div class="horizontal-scroll">
          <div v-for="game in abandonwareGames" :key="'retro-'+game.id" class="game-card glass-effect" @click="goToDetail(game.id)">
            <div class="game-image" :style="{ backgroundImage: `url(${getGameImage(game)})` }">
              <span class="badge-retro">Clásico</span>
            </div>
            <div class="game-info">
              <h3>{{ game.title }}</h3>
              <p class="game-price text-green">Gratis</p>
              <button class="btn-outline-blue add-to-cart-btn" :class="{ 'btn-added': addedGames[game.id] }" @click.stop="handleAddToCart(game)">
                {{ addedGames[game.id] ? '¡Añadido!' : 'Obtener ahora' }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="store-section" v-if="recommendedGames.length > 0">
        <div class="section-header">
          <h2 class="section-title">Te recomendamos</h2>
        </div>
        <div class="horizontal-scroll">
          <div v-for="game in recommendedGames" :key="'rec-'+game.id" class="game-card glass-effect" @click="goToDetail(game.id)">
            <div class="game-image" :style="{ backgroundImage: `url(${getGameImage(game)})` }"></div>
            <div class="game-info">
              <h3>{{ game.title }}</h3>
              <p class="game-price">${{ Number(game.price).toFixed(2) }}</p>
              <button class="btn-orange add-to-cart-btn" :class="{ 'btn-added': addedGames[game.id] }" @click.stop="handleAddToCart(game)">
                {{ addedGames[game.id] ? '¡Añadido!' : 'Añadir al carrito' }}
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { initialGames } from '../data/games.js';
import { addToCart } from '../store/cart.js';

const route = useRoute();
const router = useRouter();

const allGames = ref([]);
const addedGames = ref({});

const currentSlide = ref(0);
let carouselInterval = null;

onMounted(() => {
  const localGames = JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
  allGames.value = [...initialGames, ...localGames];

  startCarousel();
});

onUnmounted(() => {
  clearInterval(carouselInterval);
});

const startCarousel = () => {
  carouselInterval = setInterval(() => {
    if (featuredGames.value.length > 0) {
      currentSlide.value = (currentSlide.value + 1) % featuredGames.value.length;
    }
  }, 5000);
};

const setSlide = (index) => {
  currentSlide.value = index;
  clearInterval(carouselInterval);
  startCarousel();
};

const getGameImage = (game) => {
  return (game.gallery && game.gallery.length > 0) ? game.gallery[0] : game.image;
};

const featuredGames = computed(() => {
  let featured = allGames.value.filter(g => g.isFlash || g.es_destacado);
  if (featured.length === 0) featured = allGames.value.slice(0, 3);
  return featured.slice(0, 4);
});

const trendingGames = computed(() => {
  return [...allGames.value]
    .filter(g => g.productType !== 'abandonware')
    .sort((a, b) => (b.sales || 0) - (a.sales || 0))
    .slice(0, 5);
});

const abandonwareGames = computed(() => {
  return allGames.value.filter(g => g.productType === 'abandonware' || g.isAbandonware).slice(0, 5);
});

const recommendedGames = computed(() => {
  return [...allGames.value].reverse().filter(g => g.productType !== 'abandonware').slice(0, 5);
});

const isSearchMode = computed(() => {
  return !!route.query.category || !!route.query.search;
});

const displayedGames = computed(() => {
  let filtered = allGames.value;
  if (route.query.category) {
    const catQuery = route.query.category.toLowerCase();
    filtered = filtered.filter(game => {
      if (Array.isArray(game.category)) return game.category.some(c => c.toLowerCase() === catQuery);
      return game.category && game.category.toLowerCase() === catQuery;
    });
  }
  if (route.query.search) {
    const searchQuery = route.query.search.toLowerCase();
    filtered = filtered.filter(game => game.title.toLowerCase().includes(searchQuery));
  }
  return filtered;
});

const pageTitle = computed(() => {
  if (route.query.category) return `Categoría: ${route.query.category}`;
  if (route.query.search) return `Resultados para: "${route.query.search}"`;
  return 'Catálogo';
});

const clearFilters = () => { router.push({ path: '/' }); };
const goToDetail = (id) => { router.push({ path: `/game/${id}` }); };
const goToCategory = (cat) => { router.push({ path: '/', query: { category: cat } }); };

const handleAddToCart = (game) => {
  if (game.format === 'fisico' && (game.stock === undefined || game.stock <= 0)) {
    alert("Este artículo está agotado por el momento.");
    return;
  }
  addToCart(game, game.format || 'digital', game.edition || 'Standard Edition');
  addedGames.value[game.id] = true;
  setTimeout(() => { addedGames.value[game.id] = false; }, 1500);
};
</script>

<style scoped>
.home-container {
  width: 100%;
  max-width: 1300px;
  margin: 30px auto 60px auto;
  padding: 0 20px;
}

.glass-effect {
  background-color: rgba(10, 61, 61, 0.65);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(164, 229, 229, 0.1);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.hero-carousel {
  position: relative;
  width: 100%;
  height: 400px;
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 50px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.carousel-inner {
  position: relative;
  width: 100%;
  height: 100%;
}

.hero-slide {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background-size: cover;
  background-position: center;
  opacity: 0;
  transition: opacity 0.8s ease-in-out;
  cursor: pointer;
}

.hero-slide.active {
  opacity: 1;
  z-index: 2;
}

.hero-overlay {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: linear-gradient(to right, rgba(13, 79, 79, 0.95) 0%, rgba(13, 79, 79, 0.4) 50%, transparent 100%);
  display: flex;
  align-items: center;
  padding: 0 50px;
}

.hero-content {
  max-width: 500px;
}

.hero-tag {
  background-color: #a4e5e5;
  color: #0a3d3d;
  font-size: 12px;
  font-weight: bold;
  padding: 4px 10px;
  border-radius: 4px;
  text-transform: uppercase;
  margin-bottom: 15px;
  display: inline-block;
}

.hero-content h2 {
  font-size: 42px;
  color: #ffffff;
  margin: 0 0 20px 0;
  text-shadow: 0 2px 8px rgba(0,0,0,0.6);
  line-height: 1.1;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.hero-price {
  font-size: 28px;
  font-weight: bold;
  color: #ffffff;
}

.carousel-indicators {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
  z-index: 10;
}

.dot {
  width: 12px;
  height: 12px;
  background-color: rgba(255,255,255,0.4);
  border-radius: 50%;
  cursor: pointer;
  transition: 0.3s;
}

.dot.active {
  background-color: #ff5e00;
  transform: scale(1.2);
}

.store-section {
  margin-bottom: 50px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  border-bottom: 1px solid rgba(164, 229, 229, 0.2);
  padding-bottom: 10px;
  margin-bottom: 20px;
}

.section-title {
  font-size: 22px;
  color: #ffffff;
  margin: 0;
  font-weight: 600;
}

.view-all {
  color: #a4e5e5;
  font-size: 14px;
  cursor: pointer;
  transition: 0.2s;
}
.view-all:hover { text-decoration: underline; color: #ffffff; }

.horizontal-scroll {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 20px;
}

.game-card {
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
  cursor: pointer;
}

.game-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.5);
  border-color: rgba(164, 229, 229, 0.3);
}

.game-image {
  height: 140px;
  background-size: cover;
  background-position: center;
  background-color: #0a3d3d;
  position: relative;
}

.badge-retro {
  position: absolute;
  top: 10px; left: 10px;
  background-color: #ff5e00;
  color: white;
  font-size: 11px;
  font-weight: bold;
  padding: 3px 8px;
  border-radius: 4px;
  text-transform: uppercase;
}

.game-info {
  padding: 15px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.game-info h3 {
  font-size: 16px;
  margin: 0 0 10px 0;
  font-weight: 600;
  color: white;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.game-price {
  font-size: 16px;
  color: #ffffff;
  font-weight: bold;
  margin-bottom: 15px;
}

.text-green { color: #2ecc71 !important; }

.add-to-cart-btn {
  margin-top: auto;
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  font-weight: bold;
  font-size: 14px;
  transition: 0.2s;
}

.btn-orange { background-color: #ff5e00; color: white; border: none; cursor: pointer; }
.btn-orange:hover { background-color: #e65500; }

.btn-outline-blue { background: transparent; border: 1px solid #a4e5e5; color: #a4e5e5; cursor: pointer; }
.btn-outline-blue:hover { background-color: #a4e5e5; color: #0a3d3d; }

.btn-added { background-color: #2ecc71 !important; color: #004d00 !important; border-color: #2ecc71 !important; }

.search-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  border-bottom: 1px solid rgba(164, 229, 229, 0.2);
  padding-bottom: 15px;
}

.games-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 25px;
}

.empty-state {
  text-align: center;
  padding: 50px;
  color: #cbdada;
  background-color: rgba(10, 61, 61, 0.65);
  border-radius: 12px;
  font-size: 18px;
}

@media (max-width: 768px) {
  .hero-carousel { height: 250px; }
  .hero-overlay { padding: 0 20px; background: rgba(13, 79, 79, 0.7); }
  .hero-content h2 { font-size: 26px; }
  .hero-price { font-size: 22px; }
  .horizontal-scroll { grid-template-columns: 1fr 1fr; gap: 10px; }
  .game-image { height: 100px; }
  .game-info h3 { font-size: 14px; }
}
</style>