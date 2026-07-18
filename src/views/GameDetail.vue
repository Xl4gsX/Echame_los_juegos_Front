<template>
  <template v-if="currentGame">
    
    <div class="hero-banner-wrapper" :style="{ backgroundImage: `url(${coverImage})` }">
      <div class="hero-gradient-overlay"></div>
      
      <div class="ig-layout top-content">
        <button @click="router.push('/')" class="btn-back">← Volver a la Tienda</button>
        
        <div class="buy-card glass-effect">
          <div class="cover-container">
            <img :src="coverImage" :alt="currentGame.title" class="main-cover" />
          </div>
          
          <div class="buy-info">
            <h1>{{ currentGame.title }}</h1>
            
            <div class="edition-wrapper" v-if="relatedEditions.length > 0 && currentGame.productType !== 'coleccionable'">
              <select @change="switchEdition" :value="currentGame.id" class="edition-select glass-input">
                <option v-for="edition in relatedEditions" :key="edition.id" :value="edition.id">
                  {{ edition.edition || 'Standard Edition' }}
                </option>
              </select>
            </div>
            
            <div class="price-action glass-input">
              <span class="price">${{ Number(currentGame.price).toFixed(2) }}</span>
              <button class="btn-orange btn-buy" :class="{ 'btn-added': isAdded }" @click="handleAddToCart">
                <svg v-if="!isAdded" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 8px;"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 8px;"><polyline points="20 6 9 17 4 12"></polyline></svg>
                {{ isAdded ? '¡Añadido al carrito!' : 'Añadir al carrito' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <main class="ig-layout bottom-content">
      <section class="content-split">
        
        <div class="left-column">
          <div class="about-section">
            <h2>Acerca del artículo</h2>
            <p class="description">{{ currentGame.description }}</p>
          </div>
          
          <div class="gallery-section" v-if="videoEmbedUrl || (currentGame.gallery && currentGame.gallery.length > 0)">
            <h2>Visuales</h2>
            <div class="main-visual">
              <iframe v-if="videoEmbedUrl" :src="videoEmbedUrl" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width: 100%; height: 100%; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.5);"></iframe>
              <img v-else :src="currentGame.gallery[0]" alt="Portada" />
            </div>
            <div class="thumbnails" v-if="currentGame.gallery && currentGame.gallery.length > 1">
              <img 
                v-for="(img, index) in currentGame.gallery.slice(1, 5)" 
                :key="index" 
                :src="img" 
                alt="Thumbnail" 
              />
            </div>
          </div>

          <div class="requirements-section" v-if="currentGame.sistema_operativo || currentGame.requisitos_minimos || currentGame.emulador_recomendado">
            <h2>Requisitos del Sistema</h2>
            <div class="req-grid glass-effect">
              
              <div class="req-box" v-if="currentGame.sistema_operativo">
                <h4>Sistema / OS</h4>
                <p>{{ currentGame.sistema_operativo }}</p>
              </div>
              
              <div class="req-box" v-if="currentGame.emulador_recomendado">
                <h4>Emulador Recomendado</h4>
                <p class="text-orange">{{ currentGame.emulador_recomendado }}</p>
              </div>

              <div class="req-box full-width" v-if="currentGame.requisitos_minimos">
                <h4>Requisitos Mínimos</h4>
                <p>{{ currentGame.requisitos_minimos }}</p>
              </div>

              <div class="req-box full-width" v-if="currentGame.requisitos_recomendados">
                <h4>Requisitos Recomendados</h4>
                <p>{{ currentGame.requisitos_recomendados }}</p>
              </div>
            </div>
          </div>
        </div>

        <aside class="right-column">
          <div class="info-box glass-effect sticky-aside">
            <h3>Información del producto</h3>
            <ul class="tech-details">
              <li>
                <span>Tipo</span>
                <strong style="text-transform: capitalize;">{{ currentGame.productType || 'Juego' }}</strong>
              </li>
              <li v-if="currentGame.productType !== 'coleccionable'">
                <span>Plataforma</span>
                <strong>{{ currentGame.platform || 'PC' }}</strong>
              </li>
              <li>
                <span>Formato</span>
                <strong :class="currentGame.format === 'digital' ? 'text-blue' : 'text-purple'">
                  {{ currentGame.format === 'digital' ? 'Clave Digital' : 'Copia Física' }}
                </strong>
              </li>
              <li v-if="currentGame.estado_fisico">
                <span>Estado Físico</span>
                <strong style="text-transform: capitalize;">{{ currentGame.estado_fisico.replace(/_/g, ' ') }}</strong>
              </li>
              <li>
                <span>Categoría(s)</span>
                <strong style="text-transform: capitalize;">
                  {{ Array.isArray(currentGame.category) ? currentGame.category.join(', ') : currentGame.category }}
                </strong>
              </li>
              <li>
                <span>Disponibilidad</span>
                <div style="text-align: right;">
                  <strong :class="!isOutOfStock ? 'text-green' : 'text-red'">
                    {{ !isOutOfStock ? 'En Stock' : 'Agotado' }}
                  </strong>
                  <p v-if="isOutOfStock" style="font-size: 12px; color: #ef4444; margin-top: 4px; margin-bottom: 0;">
                    ¡Próximamente más copias!
                  </p>
                </div>
              </li>
              <li v-if="currentGame.isAbandonware">
                <span>Licencia</span>
                <strong class="text-orange">Abandonware Gratuito</strong>
              </li>
            </ul>

            <div v-if="currentGame.manual_url" style="margin-top: 30px;">
              <h3 style="margin-bottom: 15px;">Material Extra</h3>
              <a :href="currentGame.manual_url" target="_blank" class="btn-outline-blue" style="display: block; text-align: center; text-decoration: none; padding: 12px;">
                  Descargar Manual Original
              </a>
            </div>
          </div>
        </aside>
      </section>

      <section class="reviews-section">
        <div class="reviews-header">
          <h2>Reseñas de la comunidad</h2>
          <button class="btn-outline-blue" @click="showReviewModal = true">Escribir una reseña</button>
        </div>

        <div v-if="!currentGame.reviews || currentGame.reviews.length === 0" class="reviews-placeholder glass-effect">
          <p>Aún no hay reseñas. ¡Sé el primero en opinar!</p>
        </div>

        <div v-else class="reviews-list">
          <div class="reviews-grid">
            <div v-for="review in currentGame.reviews" :key="review.id" class="review-card glass-effect">
              <div class="review-header-inner">
                <div class="reviewer-info">
                  <div class="avatar">{{ review.user.charAt(0) }}</div>
                  <div>
                    <h4>{{ review.user }}</h4>
                    <span class="review-date">{{ review.date }}</span>
                    <span v-if="review.compra_verificada" class="verified-badge">✓ Compra verificada</span>
                  </div>
                </div>
                <div class="stars">
                <svg v-for="n in 5" :key="n" width="18" height="18" viewBox="0 0 24 24" 
                     :fill="n <= review.rating ? '#fbbf24' : 'none'" 
                     stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </div>
              </div>
              <p class="review-text">{{ review.text }}</p>
              
              <div class="review-actions" style="margin-top: 15px;">
                <button class="btn-useful" :class="{ 'voted': review.voted }" @click="voteReview(review)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 6px;">
                    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
                  </svg>
                  Útil ({{ review.votos_utiles || 0 }})
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

<div v-if="showReviewModal" class="modal-overlay" @click.self="showReviewModal = false">
  <div class="modal-content glass-effect">
    <h3 style="color: white; margin-bottom: 20px;">¿Qué te pareció {{ currentGame.title }}?</h3>
    
    <div class="star-selector">
      <svg 
        v-for="star in 5" 
        :key="star" 
        @click="newReview.rating = star"
        width="40" height="40" viewBox="0 0 24 24" 
        :fill="star <= newReview.rating ? '#fbbf24' : 'none'" 
        stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
        class="star-svg"
        :class="{ 'active': star <= newReview.rating }"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    </div>

    <textarea 
      v-model="newReview.text" 
      class="form-input glass-input" 
      placeholder="Escribe tu opinión aquí..." 
      style="resize: vertical; min-height: 100px; width: 100%; margin-bottom: 20px;"
      required
    ></textarea>
    
    <div style="display: flex; justify-content: flex-end; gap: 10px;">
      <button class="btn-outline-red" @click="showReviewModal = false">Cancelar</button>
      <button class="btn-orange" @click="submitReview" :disabled="!newReview.text.trim()">Publicar Reseña</button>
    </div>
  </div>
</div>
  </template>

  <main v-else class="not-found">
    <div style="background-color: #313338; padding: 40px; border-radius: 12px; display: inline-block; border: 1px solid #41434a;">
      <h2 style="color: #ef4444; margin-bottom: 15px;">Artículo no encontrado</h2>
      <p style="color: #b5bac1; margin-bottom: 25px;">El artículo que buscas no existe o ha sido eliminado por el vendedor.</p>
      <button @click="router.push('/')" class="btn-orange">Volver a la Tienda</button>
    </div>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { initialGames } from '../data/games.js';
import { addToCart } from '../store/cart.js';

const route = useRoute();
const router = useRouter();

const allGames = ref([]);
const isAdded = ref(false);

onMounted(() => {
  const localGames = JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
  const localIds = localGames.map(g => Number(g.id));
  const filteredInitialGames = initialGames.filter(g => !localIds.includes(Number(g.id)));
  allGames.value = [...filteredInitialGames, ...localGames];
});

const currentGame = computed(() => {
  if (allGames.value.length === 0) return null;
  return allGames.value.find(g => Number(g.id) === Number(route.params.id));
});

const isOutOfStock = computed(() => {
  if (!currentGame.value) return false;
  return currentGame.value.format === 'fisico' && (currentGame.value.stock === undefined || currentGame.value.stock <= 0);
});

const videoEmbedUrl = computed(() => {
  if (!currentGame.value || !currentGame.value.videoUrl) return null;
  const url = currentGame.value.videoUrl;
  let videoId = '';
  if (url.includes('youtube.com/watch?v=')) {
    videoId = url.split('v=')[1].split('&')[0];
  } else if (url.includes('youtu.be/')) {
    videoId = url.split('youtu.be/')[1].split('?')[0];
  }
  return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
});

const relatedEditions = computed(() => {
  if (!currentGame.value || currentGame.value.productType === 'coleccionable') return [];
  return allGames.value.filter(g => 
    g.title.toLowerCase() === currentGame.value.title.toLowerCase() && 
    g.productType !== 'coleccionable'
  );
});

const coverImage = computed(() => {
  if (!currentGame.value) return '';
  return (currentGame.value.gallery && currentGame.value.gallery.length > 0) 
    ? currentGame.value.gallery[0] 
    : currentGame.value.image;
});

const switchEdition = (event) => {
  const newId = event.target.value;
  router.replace({ path: `/game/${newId}` });
};

const handleAddToCart = () => {
  if (isOutOfStock.value) {
    alert("Este artículo está agotado por el momento. ¡Próximamente tendremos más copias!");
    return;
  }
  addToCart(currentGame.value, currentGame.value.format, currentGame.value.edition || 'Standard Edition');
  isAdded.value = true;
  setTimeout(() => { isAdded.value = false; }, 1500);
};

const voteReview = (review) => {
  if (!review.voted) {
    review.votos_utiles = (review.votos_utiles || 0) + 1;
    review.voted = true;
  }
};

const showReviewModal = ref(false);
const newReview = ref({ rating: 5, text: '' });

const submitReview = () => {
  if (!newReview.value.text.trim()) return;

  const games = JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
  const gameIndex = games.findIndex(g => Number(g.id) === Number(currentGame.value.id));
  
  if (gameIndex > -1) {
    if (!games[gameIndex].reviews) games[gameIndex].reviews = [];
    games[gameIndex].reviews.push({
      id: Date.now(),
      user: 'Usuario Invitado',
      rating: newReview.value.rating,
      text: newReview.value.text,
      date: new Date().toLocaleDateString(),
      votos_utiles: 0,
      compra_verificada: false
    });
    localStorage.setItem('echamelosjuegos_games', JSON.stringify(games));
    
    const localGames = JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
    allGames.value = [...initialGames, ...localGames];
  }

  showReviewModal.value = false;
  newReview.value = { rating: 5, text: '' };
};
</script>

<style scoped>
.hero-banner-wrapper {
  position: relative;
  width: 100%;
  background-size: cover;
  background-position: center 25%;
  background-repeat: no-repeat;
  background-attachment: fixed;
}

.hero-gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  background: linear-gradient(to bottom, rgba(43, 45, 49, 0.4) 0%, rgba(43, 45, 49, 0.9) 60%, rgba(43, 45, 49, 1) 100%);
  z-index: 1;
}

.glass-effect {
  background-color: #313338 !important;
  backdrop-filter: none;
  border: 1px solid #41434a;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.glass-input {
  background-color: #1e1f22 !important;
  border: 1px solid #41434a !important;
}

.ig-layout { max-width: 1400px; width: 95%; margin: 0 auto; padding: 0 20px; color: #e0e0e0; }
.top-content { position: relative; z-index: 2; padding-top: 40px; padding-bottom: 20px; }
.bottom-content { position: relative; z-index: 2; padding-bottom: 60px; }

.btn-back {
  background: transparent; border: none; color: #b5bac1; font-size: 14px; 
  cursor: pointer; margin-bottom: 20px; padding: 0; text-shadow: 0 2px 4px rgba(0,0,0,0.5);
  transition: color 0.2s;
}
.btn-back:hover { color: #ffffff; text-decoration: underline; }

.buy-card { display: flex; border-radius: 12px; overflow: hidden; }
.cover-container { width: 35%; max-width: 500px; }
.main-cover { width: 100%; height: 100%; object-fit: cover; display: block; }
.buy-info { padding: 40px 50px; width: 65%; display: flex; flex-direction: column; justify-content: center; }

.buy-info h1 { font-size: 48px; color: #ffffff; margin-bottom: 25px; text-shadow: 0 2px 8px rgba(0,0,0,0.5); }

.edition-select { width: 100%; padding: 15px; color: #ffffff; border-radius: 8px; margin-bottom: 30px; font-size: 16px; cursor: pointer; transition: 0.2s;}
.edition-select:focus { border-color: #ea580c !important; outline: none; }

.price-action { display: flex; align-items: center; justify-content: space-between; padding: 25px; border-radius: 8px; }
.price { font-size: 40px; font-weight: bold; color: #ffffff; }

.btn-buy { display: flex; align-items: center; justify-content: center; padding: 15px 30px; font-size: 18px; border-radius: 8px; width: 50%; }

.content-split { display: grid; grid-template-columns: 2.5fr 1fr; gap: 50px; margin-bottom: 50px; }
.content-split h2 { font-size: 24px; color: #ffffff; border-bottom: 1px solid #41434a; padding-bottom: 10px; margin-bottom: 20px; }
.description { font-size: 16px; line-height: 1.8; color: #b5bac1; margin-bottom: 40px; white-space: pre-wrap; }

.requirements-section { margin-top: 50px; }
.req-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; padding: 25px; border-radius: 8px; }
.req-box h4 { color: #b5bac1; font-size: 14px; text-transform: uppercase; margin: 0 0 8px 0; }
.req-box p { color: #f2f3f5; font-size: 15px; margin: 0; white-space: pre-wrap; line-height: 1.5; }
.full-width { grid-column: 1 / -1; border-top: 1px solid #41434a; padding-top: 20px; margin-top: 10px; }

.main-visual { height: 450px; margin-bottom: 15px; border-radius: 8px; overflow: hidden; }
.main-visual img { width: 100%; height: 100%; object-fit: cover; box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
.thumbnails { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; }
.thumbnails img { width: 100%; height: 100px; object-fit: cover; border-radius: 6px; cursor: pointer; transition: opacity 0.2s; }
.thumbnails img:hover { opacity: 0.7; }

.sticky-aside { position: sticky; top: 20px; }
.info-box { padding: 30px; border-radius: 8px; }
.info-box h3 { color: #ffffff; margin-bottom: 25px; font-size: 18px; border-bottom: 1px solid #41434a; padding-bottom: 15px; }
.tech-details { list-style: none; padding: 0; margin: 0; }
.tech-details li { display: flex; justify-content: space-between; border-bottom: 1px solid #41434a; padding: 15px 0; font-size: 15px; }
.tech-details li:last-child { border-bottom: none; }
.tech-details span { color: #b5bac1; }
.tech-details strong { color: #ffffff; text-align: right; }

.text-blue { color: #ea580c !important; }
.text-purple { color: #a1a1aa !important; }
.text-green { color: #22c55e !important; }
.text-red { color: #ef4444 !important; }
.text-orange { color: #ea580c !important; }

.reviews-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #41434a; padding-bottom: 15px; margin-bottom: 30px; }
.reviews-header h2 { font-size: 24px; color: #ffffff; margin: 0; }
.reviews-placeholder { padding: 50px; text-align: center; border-radius: 8px; color: #b5bac1; border: 1px dashed #41434a; font-size: 18px;}

.reviews-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(450px, 1fr)); gap: 20px; }
.review-card { padding: 25px; border-radius: 12px; border-left: 4px solid #ea580c; }
.review-header-inner { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; }
.reviewer-info { display: flex; align-items: center; gap: 15px; }

.avatar { width: 45px; height: 45px; border-radius: 50%; background-color: #41434a; color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 20px; }
.reviewer-info h4 { margin: 0 0 5px 0; color: white; font-size: 16px;}
.review-date { font-size: 13px; color: #80848e; }
.verified-badge { font-size: 12px; color: #22c55e; margin-left: 10px; background: rgba(34, 197, 94, 0.1); padding: 3px 8px; border-radius: 4px; }
.stars { color: #fbbf24; font-size: 20px; letter-spacing: 2px; }
.review-text { color: #dbdee1; line-height: 1.7; margin: 0 0 20px 0; font-size: 15px;}

.review-actions { display: flex; justify-content: flex-end; }
.btn-useful { 
  background: transparent; 
  border: 1px solid #80848e; 
  color: #b5bac1; 
  border-radius: 6px; 
  padding: 6px 16px; 
  font-size: 13px; 
  cursor: pointer; 
  transition: 0.2s; 
  display: flex;
  align-items: center; 
}
.btn-useful:hover { border-color: #ea580c; color: #ffffff; }
.btn-useful.voted { background-color: #ea580c; color: #ffffff; border-color: #ea580c; font-weight: bold; }
.not-found { padding: 100px 20px; text-align: center; }
.modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(43, 45, 49, 0.8); backdrop-filter: blur(5px); z-index: 1000; display: flex; align-items: center; justify-content: center; }
.modal-content { padding: 40px; border-radius: 12px; width: 90%; max-width: 600px; }

.star-selector { display: flex; gap: 8px; font-size: 35px; color: #b5bac1; cursor: pointer; margin-bottom: 25px; justify-content: center; }
.star-selector span:hover, .star-selector span.active { color: #fbbf24; }
.form-input { padding: 15px; border-radius: 8px; color: white; outline: none; transition: 0.2s; font-size: 15px;}

.btn-outline-red { background: transparent; border: 1px solid #ef4444; color: #ef4444; padding: 12px 25px; border-radius: 8px; cursor: pointer; font-weight: bold;}
.btn-outline-red:hover { background-color: #ef4444; color: white; }

@media (max-width: 900px) {
  .ig-layout { width: 100%; padding: 0 15px; }
  .buy-card { flex-direction: column; }
  .cover-container { width: 100%; max-width: 100%; height: 300px; }
  .buy-info { width: 100%; padding: 25px; }
  .buy-info h1 { font-size: 32px; }
  .content-split { grid-template-columns: 1fr; gap: 30px; }
  .price-action { flex-direction: column; gap: 20px; }
  .btn-buy { width: 100%; }
  .main-visual { height: 250px; }
  .reviews-grid { grid-template-columns: 1fr; }
}
</style>