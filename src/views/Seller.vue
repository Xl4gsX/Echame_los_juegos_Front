<template>
  <main class="page-main-wide">
    <div class="account-layout">
      
      <aside class="account-sidebar">
        <button class="account-tab-btn" :class="{ active: activeTab === 'dashboard' }" @click="activeTab = 'dashboard'">Resumen e Inventario</button>
        <button class="account-tab-btn" :class="{ active: activeTab === 'publish' }" @click="resetForm()">
          {{ editIndex > -1 ? 'Editando Publicación' : 'Publicar Nuevo Artículo' }}
        </button>
        <button class="account-tab-btn" :class="{ active: activeTab === 'reviews' }" @click="activeTab = 'reviews'">
          Comentarios y Reseñas
        </button>
        <div class="divider"></div>
        <button class="account-tab-btn" style="color: #a4e5e5;" @click="router.push('/account')">← Volver a Mi Cuenta</button>
      </aside>

      <section class="account-content-area">
        
        <div v-if="activeTab === 'dashboard'" class="tab-content">
          <div class="section-header"><h2>Mi Inventario y Finanzas</h2></div>

          <div v-if="sellerNotifications.length > 0" style="margin-bottom: 30px;">
            <h3 style="color: white; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ea580c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
              Alertas de Ventas
            </h3>
            
            <div v-for="(notif, idx) in sellerNotifications" :key="idx" class="admin-announcement-card" style="background-color: #313338; border-left: 4px solid #ea580c; margin-bottom: 10px; border-radius: 8px; padding: 15px;">
              <div style="display: flex; gap: 15px; align-items: center;">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ea580c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
                <div>
                  <h4 style="margin: 0; color: #ffffff;">{{ notif.title }}</h4>
                  <p style="margin: 0; color: #b5bac1; font-size: 13px;">{{ notif.message }}</p>
                </div>
              </div>
              
              <div style="display: flex; gap: 10px; align-items: center; margin-top: 10px;">
                <button v-if="notif.gameId" @click="router.push(`/game/${notif.gameId}`)" class="btn-outline-secondary">Ver Artículo</button>
                <button @click="removeNotification(idx)" class="btn-outline-secondary">Leída</button>
              </div>
            </div>
          </div>
          
          <div class="dashboard-stats">
            <div class="stat-card">
              <h3>Artículos Activos</h3>
              <p class="stat-number">{{ vendorGames.length }}</p>
            </div>
            <div class="stat-card">
              <h3>Ventas (Unidades)</h3>
              <p class="stat-number">{{ totalSalesCount }}</p>
            </div>
            <div class="stat-card">
              <h3>Ingresos Brutos</h3>
              <p class="stat-number text-blue">${{ grossEarnings.toFixed(2) }}</p>
            </div>
            <div class="stat-card">
              <h3>Comisión Plataforma ({{ (commissionRate * 100).toFixed(1) }}%)</h3>
              <p class="stat-number text-red">-${{ platformCommission.toFixed(2) }}</p>
            </div>
            <div class="stat-card span-full" style="border-top-color: #2ecc71; background-color: #113a3a;">
              <h3 style="color: #2ecc71;">Ganancias Netas (Disponibles para retirar)</h3>
              <p class="stat-number" style="color: #2ecc71; font-size: 38px;">${{ netEarnings.toFixed(2) }}</p>
            </div>
          </div>

          <div v-if="vendorGames.length === 0" class="empty-state" style="margin-top: 20px;">
            <p>Aún no has publicado ningún artículo.</p>
            <button @click="resetForm()" class="btn-orange" style="margin-top: 15px;">Publicar ahora</button>
          </div>

          <div v-else style="overflow-x: auto; margin-top: 20px;">
            <table class="inventory-table">
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Título / Artículo</th>
                  <th>Formato</th>
                  <th>Precio</th>
                  <th>Ventas</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(game, index) in vendorGames" :key="game.id">
                  <td style="text-transform: capitalize;">
                    <span :class="{'text-orange': game.productType === 'abandonware', 'text-blue': game.productType === 'coleccionable'}">
                      {{ game.productType }}
                    </span>
                  </td>
                  <td><strong>{{ game.title }}</strong><br><small style="color: #8fb8b8">{{ game.edition || 'N/A' }}</small></td>
                  <td style="text-transform: capitalize;">{{ game.format }}</td>
                  <td>${{ Number(game.price).toFixed(2) }}</td>
                  <td><strong>{{ game.sales || 0 }}</strong></td>
                  <td>
                    <div style="display: flex; gap: 8px;">
                      <button class="btn-outline-blue" @click="editGame(index)">Editar</button>
                      <button class="btn-outline-red" @click="deleteGame(index)">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                      </button>                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="activeTab === 'publish'" class="tab-content">
          <div class="section-header">
            <h2>{{ editIndex > -1 ? 'Editar Publicación' : 'Publicar Nuevo Artículo' }}</h2>
          </div>
          
          <form @submit.prevent="publishGame" class="form-grid-wide">
            
            <div class="form-group span-3">
              <label class="form-label">Tipo de Producto</label>
              <div class="radio-group">
                <label class="radio-label"><input type="radio" v-model="newGame.productType" value="juego"> Videojuego</label>
                <label class="radio-label"><input type="radio" v-model="newGame.productType" value="abandonware"> Abandonware</label>
                <label class="radio-label"><input type="radio" v-model="newGame.productType" value="coleccionable"> Coleccionable</label>
              </div>
            </div>

            <div class="form-group span-2">
              <label class="form-label">Título del Artículo</label>
              <input type="text" class="form-input" v-model="newGame.title" placeholder="Ej. Forza Horizon 5 / Figura Mario" required>
            </div>

            <div class="form-group span-3">
              <label class="form-label">Categoría Principal</label>
              <select class="form-input" v-model="newGame.mainCategory">
                <option v-for="cat in categoriasDb" :key="cat" :value="cat">{{ cat }}</option>
              </select>
            </div>

            <div class="form-group span-3">
              <label class="form-label">Categorías Adicionales / Etiquetas (Opcional)</label>
              <div class="checkbox-grid">
                <label v-for="cat in categoriasDb" :key="'sub-'+cat" class="checkbox-label" v-show="cat !== newGame.mainCategory">
                  <input type="checkbox" :value="cat" v-model="newGame.subCategories">
                  {{ cat }}
                </label>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Formato</label>
              <select class="form-input" v-model="newGame.format" :disabled="newGame.productType === 'coleccionable'">
                <option value="digital">Clave Digital</option>
                <option value="fisico">Físico</option>
              </select>
            </div>

            <div class="form-group" v-if="newGame.format === 'fisico'">
              <label class="form-label">Estado Físico</label>
              <select class="form-input" v-model="newGame.estado_fisico">
                <option value="sellado">Nuevo / Sellado</option>
                <option value="completo">Completo (Caja, Disco, Manual)</option>
                <option value="caja_y_disco">Caja y Disco</option>
                <option value="solo_disco">Solo Disco / Cartucho</option>
                <option value="disco_con_detalles">Disco con Detalles</option>
                <option value="sin_caja">Sin Caja</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Precio (USD)</label>
              <input type="number" class="form-input" v-model="newGame.price" step="0.01" min="0" :disabled="newGame.productType === 'abandonware'" required>
            </div>

            <div class="form-group" v-if="newGame.format === 'fisico'">
              <label class="form-label">Cantidad de Piezas (Stock)</label>
              <input type="number" class="form-input" v-model="newGame.stock" min="1" required>
            </div>

            <div class="form-group" v-if="newGame.format === 'digital'">
              <label class="form-label">Subir archivo de Claves (.txt, .xml)</label>
              <input type="file" class="form-input" accept=".txt,.xml" style="padding: 8px;">
            </div>

            <template v-if="newGame.productType !== 'coleccionable'">
              <div class="form-group">
                <label class="form-label">Plataforma</label>
                <select class="form-input" v-model="newGame.platform">
                  <option v-for="plat in plataformasDb" :key="plat" :value="plat">{{ plat }}</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label">Edición</label>
                <select class="form-input" v-model="newGame.edition">
                  <option value="Standard Edition">Standard Edition</option>
                  <option value="Deluxe Edition">Deluxe Edition</option>
                  <option value="Premium Edition">Premium Edition</option>
                  <option value="Game of the Year">Game of the Year</option>
                  <option value="Ultimate Edition">Ultimate Edition</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label">Trailer (Enlace de YouTube)</label>
                <input type="url" class="form-input" v-model="newGame.videoUrl" placeholder="https://www.youtube.com/watch?v=...">
              </div>
            </template>

            <template v-if="newGame.format === 'digital' || newGame.productType === 'abandonware'">
              <div class="span-3 req-builder-card glass-effect">
                <div class="req-header">
                    <h3 style="color: #ea580c; margin: 0 0 5px 0; display: flex; align-items: center; gap: 8px;">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><path d="M9 9h6"></path><path d="M9 13h6"></path><path d="M9 17h6"></path></svg>
                      Configurar Requisitos del Sistema (Obligatorio)
                    </h3>                  <p style="color: #8fb8b8; font-size: 13px; margin: 0;">Selecciona las especificaciones para garantizar el correcto funcionamiento del juego.</p>
                </div>
                
                <div class="req-tabs">
                  <button type="button" :class="{ active: reqTab === 'min' }" @click="reqTab = 'min'">Requisitos Mínimos</button>
                  <button type="button" :class="{ active: reqTab === 'rec' }" @click="reqTab = 'rec'">Requisitos Recomendados</button>
                </div>

                <div class="req-form-grid">
                  <div class="form-group">
                    <label class="form-label">Sistema Operativo</label>
                    <select class="form-input" v-model="reqData[reqTab].os" required>
                      <option v-for="os in osList" :key="os" :value="os">{{ os }}</option>
                    </select>
                  </div>
                  
                  <div class="form-group">
                    <label class="form-label">Memoria RAM</label>
                    <select class="form-input" v-model="reqData[reqTab].ram" required>
                      <option v-for="ram in ramList" :key="ram" :value="ram">{{ ram }}</option>
                    </select>
                  </div>

                  <div class="form-group">
                    <label class="form-label">Almacenamiento Necesario</label>
                    <div style="display: flex; gap: 10px;">
                      <input type="number" class="form-input" v-model="reqData[reqTab].storageValue" min="1" placeholder="Ej. 50" style="flex: 2;" required>
                      <select class="form-input" v-model="reqData[reqTab].storageUnit" style="flex: 1;">
                        <option value="MB">MB</option>
                        <option value="GB">GB</option>
                        <option value="TB">TB</option>
                      </select>
                    </div>
                  </div>

                  <div class="form-group">
                    <label class="form-label">Procesador (Marca y Serie)</label>
                    <select class="form-input" v-model="reqData[reqTab].cpu" required>
                      <optgroup label="Intel">
                        <option value="Intel Core i3">Intel Core i3</option>
                        <option value="Intel Core i5">Intel Core i5</option>
                        <option value="Intel Core i7">Intel Core i7</option>
                        <option value="Intel Core i9">Intel Core i9</option>
                      </optgroup>
                      <optgroup label="AMD">
                        <option value="AMD Ryzen 3">AMD Ryzen 3</option>
                        <option value="AMD Ryzen 5">AMD Ryzen 5</option>
                        <option value="AMD Ryzen 7">AMD Ryzen 7</option>
                        <option value="AMD Ryzen 9">AMD Ryzen 9</option>
                      </optgroup>
                      <optgroup label="Otros">
                        <option value="Apple Silicon (M1/M2/M3)">Apple Silicon (M1/M2/M3)</option>
                        <option value="Cualquier Procesador Básico">Cualquier Procesador Básico</option>
                      </optgroup>
                    </select>
                  </div>

                  <div class="form-group span-2">
                    <label class="form-label">Tarjeta Gráfica (GPU)</label>
                    <select class="form-input" v-model="reqData[reqTab].gpu" required>
                      <optgroup label="NVIDIA">
                        <option value="NVIDIA GTX 10-Series (Ej. 1060)">NVIDIA GTX 10-Series (Ej. 1060)</option>
                        <option value="NVIDIA RTX 20-Series (Ej. 2060)">NVIDIA RTX 20-Series (Ej. 2060)</option>
                        <option value="NVIDIA RTX 30-Series o superior">NVIDIA RTX 30-Series o superior</option>
                      </optgroup>
                      <optgroup label="AMD">
                        <option value="AMD Radeon RX 500-Series">AMD Radeon RX 500-Series</option>
                        <option value="AMD Radeon RX 5000-Series">AMD Radeon RX 5000-Series</option>
                        <option value="AMD Radeon RX 6000-Series o superior">AMD Radeon RX 6000-Series o superior</option>
                      </optgroup>
                      <optgroup label="Otros">
                        <option value="Gráficos Integrados (Intel UHD / AMD Vega)">Gráficos Integrados (Intel UHD / AMD Vega)</option>
                        <option value="Cualquier Tarjeta Gráfica Básica">Cualquier Tarjeta Gráfica Básica</option>
                      </optgroup>
                    </select>
                  </div>
                  
                  <div class="form-group span-2" v-if="newGame.productType === 'abandonware' || newGame.platform === 'Retro'">
                    <label class="form-label">Emulador Recomendado (Solo Abandonware)</label>
                    <input type="text" class="form-input" v-model="newGame.emulador_recomendado" placeholder="Ej. DOSBox, ScummVM, PCSX2...">
                  </div>

                </div>
              </div>
            </template>

            <div class="form-group span-3" style="margin-top: 20px;">
              <label class="form-label">Imágenes (Sube archivos y arrástralos para elegir la Portada)</label>
              <input type="file" multiple accept="image/png, image/jpeg, image/webp" class="file-upload-box" @change="handleImageUpload">
              <div v-if="uploadedImages.length > 0" class="image-preview-grid">
                <div 
                  v-for="(img, index) in uploadedImages" 
                  :key="index"
                  class="image-thumbnail"
                  :style="{ backgroundImage: `url(${img})` }"
                  draggable="true"
                  @dragstart="dragStart(index)"
                  @dragover.prevent="dragOver(index)"
                  @dragleave="dragLeave(index)"
                  @drop="drop(index)"
                  :class="{ 'drag-over': dragTargetIndex === index }"
                >
                  <div v-if="index === 0" class="cover-badge">PORTADA</div>
                  <button type="button" class="remove-img-btn" @click="removeImage(index)">×</button>
                </div>
              </div>
            </div>

            <div class="form-group span-3">
              <label class="form-label">Descripción Detallada</label>
              <textarea class="form-input" v-model="newGame.description" style="resize: vertical; min-height: 120px;" required></textarea>
            </div>

            <div class="form-group span-3" style="flex-direction: row; align-items: center; gap: 10px;">
              <input type="checkbox" v-model="newGame.isAbandonware" id="abandonware" style="transform: scale(1.2); accent-color: #a4e5e5;">
              <label for="abandonware" style="color: white; cursor: pointer; font-weight: bold;">Marcar como Abandonware Gratuito</label>
            </div>

            <button type="submit" class="btn-orange form-submit span-3" :class="{ 'btn-success': publishSuccess }">
              {{ publishSuccess ? '¡Guardado con éxito!' : (editIndex > -1 ? 'Actualizar Artículo' : 'Publicar Artículo') }}
            </button>
          </form>
        </div>

        <div v-if="activeTab === 'reviews'" class="tab-content">
          <div class="section-header">
            <h2>Comentarios de Clientes</h2>
          </div>
          <div v-if="allReviews.length === 0" class="empty-state">
            <p>Por el momento, tus artículos no tienen reseñas nuevas.</p>
          </div>
          <div v-else style="margin-top: 30px;">
            <div v-for="review in allReviews" :key="review.id" class="review-card">
              <div class="review-header">
                <div class="reviewer-info">
                  <div class="avatar">{{ review.user.charAt(0) }}</div>
                  <div>
                    <h4>{{ review.user }}</h4>
                    <span class="review-date">El {{ review.date }} en <strong>{{ review.gameTitle }}</strong></span>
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
                <button class="btn-outline-blue" style="padding: 6px 12px; font-size: 13px;">Responder</button>
                <button class="btn-outline-red" style="padding: 6px 12px; font-size: 13px;">Reportar comentario</button>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const activeTab = ref('dashboard');
const vendorGames = ref([]);
const publishSuccess = ref(false);
const editIndex = ref(-1);
const uploadedImages = ref([]);
const draggedIndex = ref(null);
const dragTargetIndex = ref(null);
const commissionRate = ref(0.005);

const categoriasDb = ['Acción', 'Aventura', 'RPG', 'Estrategia', 'Deportes', 'Carreras', 'Simulación', 'Terror', 'Plataformas', 'Puzzle', 'Arcade', 'Retro', 'Coleccionables'];
const plataformasDb = ['PC', 'PS5', 'PS4', 'Xbox Series X/S', 'Xbox One', 'Nintendo Switch', 'Nintendo 3DS', 'Wii U', 'PlayStation Vita', 'Retro', 'Mobile (iOS/Android)', 'Navegador'];

const osList = ['Windows 10 64-bit o superior', 'Windows 11', 'Windows 7/8 (Retro)', 'MacOS 10.15 o superior', 'Linux (Ubuntu 20.04+)', 'MS-DOS'];
const ramList = ['1 GB', '2 GB', '4 GB', '8 GB', '16 GB', '32 GB', '64 GB'];

const reqTab = ref('min');

const reqData = ref({
  min: { os: 'Windows 10 64-bit o superior', ram: '8 GB', storageValue: '', storageUnit: 'GB', cpu: 'Intel Core i5', gpu: 'NVIDIA GTX 10-Series (Ej. 1060)' },
  rec: { os: 'Windows 10 64-bit o superior', ram: '16 GB', storageValue: '', storageUnit: 'GB', cpu: 'Intel Core i7', gpu: 'NVIDIA RTX 30-Series o superior' }
});

const newGame = ref({
  productType: 'juego',
  title: '',
  edition: 'Standard Edition',
  platform: 'PC',
  format: 'digital',
  estado_fisico: 'sellado',
  mainCategory: 'Acción',
  subCategories: [],
  price: '',
  stock: 1,
  videoUrl: '',
  manual_url: '',
  description: '',
  emulador_recomendado: '',
  sistema_operativo: '',
  requisitos_minimos: '',
  requisitos_recomendados: ''
});

onMounted(() => { loadInventory(); });

const sellerNotifications = ref([]);

const loadInventory = () => {
  vendorGames.value = JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
  sellerNotifications.value = JSON.parse(localStorage.getItem('echamelosjuegos_notifications')) || [];
};

const removeNotification = (index) => {
  sellerNotifications.value.splice(index, 1);
  localStorage.setItem('echamelosjuegos_notifications', JSON.stringify(sellerNotifications.value));
};

const totalSalesCount = computed(() => vendorGames.value.reduce((total, game) => total + (game.sales || 0), 0));
const grossEarnings = computed(() => vendorGames.value.reduce((total, game) => total + ((game.sales || 0) * (game.price || 0)), 0));
const platformCommission = computed(() => grossEarnings.value * commissionRate.value);
const netEarnings = computed(() => grossEarnings.value - platformCommission.value);

const allReviews = computed(() => {
  let list = [];
  vendorGames.value.forEach(game => {
    if (game.reviews && Array.isArray(game.reviews)) {
      game.reviews.forEach(review => { list.push({ ...review, gameTitle: game.title }); });
    }
  });
  return list.sort((a, b) => b.id - a.id);
});

watch(() => newGame.value.productType, (newType) => {
  if (newType === 'abandonware') {
    newGame.value.price = 0;
    newGame.value.format = 'digital';
    newGame.value.mainCategory = 'Retro';
  } else if (newType === 'coleccionable') {
    newGame.value.format = 'fisico';
    newGame.value.mainCategory = 'Coleccionables';
    newGame.value.edition = '';
    newGame.value.platform = '';
  }
});

watch(() => newGame.value.format, (newFormat) => {
  if (newFormat === 'fisico' && newGame.value.stock < 1) newGame.value.stock = 1;
});

const handleImageUpload = (event) => {
  const files = Array.from(event.target.files);
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const MAX_WIDTH = 800;
        let width = img.width; let height = img.height;
        if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; }
        canvas.width = width; canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);
        uploadedImages.value.push(canvas.toDataURL('image/jpeg', 0.6));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
  event.target.value = '';
};

const dragStart = (index) => { draggedIndex.value = index; };
const dragOver = (index) => { dragTargetIndex.value = index; };
const dragLeave = (index) => { if (dragTargetIndex.value === index) dragTargetIndex.value = null; };

const drop = (targetIndex) => {
  dragTargetIndex.value = null;
  if (draggedIndex.value === null || draggedIndex.value === targetIndex) return;
  const temp = uploadedImages.value[draggedIndex.value];
  uploadedImages.value[draggedIndex.value] = uploadedImages.value[targetIndex];
  uploadedImages.value[targetIndex] = temp;
  draggedIndex.value = null;
};

const removeImage = (index) => { uploadedImages.value.splice(index, 1); };

const resetForm = () => {
  editIndex.value = -1;
  uploadedImages.value = [];
  newGame.value = {
    productType: 'juego', title: '', edition: 'Standard Edition', platform: 'PC', 
    format: 'digital', estado_fisico: 'sellado', mainCategory: 'Acción', subCategories: [], price: '', stock: 1, videoUrl: '', manual_url: '', description: '',
    emulador_recomendado: '', sistema_operativo: '', requisitos_minimos: '', requisitos_recomendados: ''
  };
  reqData.value.min = { os: 'Windows 10 64-bit o superior', ram: '8 GB', storageValue: '', storageUnit: 'GB', cpu: 'Intel Core i5', gpu: 'NVIDIA GTX 10-Series (Ej. 1060)' };
  reqData.value.rec = { os: 'Windows 10 64-bit o superior', ram: '16 GB', storageValue: '', storageUnit: 'GB', cpu: 'Intel Core i7', gpu: 'NVIDIA RTX 30-Series o superior' };
  activeTab.value = 'publish';
};

const parseReqs = (str, target) => {
  if (!str) return;
  const lines = str.split('\n');
  lines.forEach(line => {
    if(line.startsWith('OS: ')) target.os = line.replace('OS: ', '').trim();
    if(line.startsWith('Procesador: ')) target.cpu = line.replace('Procesador: ', '').trim();
    if(line.startsWith('Memoria: ')) target.ram = line.replace('Memoria: ', '').trim();
    if(line.startsWith('Gráficos: ')) target.gpu = line.replace('Gráficos: ', '').trim();
    if(line.startsWith('Almacenamiento: ')) {
      const storageArr = line.replace('Almacenamiento: ', '').trim().split(' ');
      target.storageValue = storageArr[0] || '';
      target.storageUnit = storageArr[1] || 'GB';
    }
  });
};

const editGame = (index) => {
  editIndex.value = index;
  const gameToEdit = vendorGames.value[index];
  newGame.value = { ...gameToEdit };
  
  if (Array.isArray(gameToEdit.category)) {
    newGame.value.mainCategory = gameToEdit.category[0] || 'Acción';
    newGame.value.subCategories = gameToEdit.category.slice(1);
  } else {
    newGame.value.mainCategory = gameToEdit.category || 'Acción';
    newGame.value.subCategories = [];
  }

  reqData.value.min = { os: 'Windows 10 64-bit o superior', ram: '8 GB', storageValue: '', storageUnit: 'GB', cpu: 'Intel Core i5', gpu: 'NVIDIA GTX 10-Series (Ej. 1060)' };
  reqData.value.rec = { os: 'Windows 10 64-bit o superior', ram: '16 GB', storageValue: '', storageUnit: 'GB', cpu: 'Intel Core i7', gpu: 'NVIDIA RTX 30-Series o superior' };

  if (gameToEdit.requisitos_minimos) parseReqs(gameToEdit.requisitos_minimos, reqData.value.min);
  if (gameToEdit.requisitos_recomendados) parseReqs(gameToEdit.requisitos_recomendados, reqData.value.rec);

  uploadedImages.value = Array.isArray(gameToEdit.gallery) ? [...gameToEdit.gallery] : [];
  activeTab.value = 'publish';
};

const buildRequirementsString = (data) => {
  if (!data.storageValue) return null;
  return `OS: ${data.os}\nProcesador: ${data.cpu}\nMemoria: ${data.ram}\nGráficos: ${data.gpu}\nAlmacenamiento: ${data.storageValue} ${data.storageUnit}`;
};

const publishGame = () => {
  if (uploadedImages.value.length === 0 && newGame.value.productType !== 'coleccionable') {
    alert("Por favor sube al menos una imagen para la portada.");
    return;
  }

  if (newGame.value.format === 'digital' || newGame.value.productType === 'abandonware') {
    newGame.value.sistema_operativo = reqData.value.min.os;
    newGame.value.requisitos_minimos = buildRequirementsString(reqData.value.min);
    newGame.value.requisitos_recomendados = buildRequirementsString(reqData.value.rec);
  }

  const finalCategories = [newGame.value.mainCategory, ...newGame.value.subCategories];
  const uniqueCategories = [...new Set(finalCategories)];

  const gamesList = JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
  const gameToSave = {
    id: editIndex.value > -1 ? gamesList[editIndex.value].id : Date.now(),
    productType: newGame.value.productType,
    title: newGame.value.title.trim(),
    edition: newGame.value.edition,
    platform: newGame.value.platform,
    format: newGame.value.format,
    estado_fisico: newGame.value.format === 'fisico' ? newGame.value.estado_fisico : null,
    category: uniqueCategories,
    price: parseFloat(newGame.value.price) || 0,
    stock: newGame.value.format === 'fisico' ? parseInt(newGame.value.stock) : 0,
    image: uploadedImages.value[0] || '',
    gallery: [...uploadedImages.value],
    videoUrl: newGame.value.videoUrl,
    manual_url: newGame.value.manual_url,
    description: newGame.value.description,
    sistema_operativo: newGame.value.sistema_operativo,
    requisitos_minimos: newGame.value.requisitos_minimos,
    requisitos_recomendados: newGame.value.requisitos_recomendados,
    emulador_recomendado: newGame.value.emulador_recomendado,
    isAbandonware: newGame.value.productType === 'abandonware',
    sales: editIndex.value > -1 ? gamesList[editIndex.value].sales : 0,
    reviews: editIndex.value > -1 ? gamesList[editIndex.value].reviews : []
  };

  try {
    if (editIndex.value > -1) { gamesList[editIndex.value] = gameToSave; } 
    else { gamesList.push(gameToSave); }
    localStorage.setItem('echamelosjuegos_games', JSON.stringify(gamesList));
    
    loadInventory();
    publishSuccess.value = true;
    setTimeout(() => { publishSuccess.value = false; activeTab.value = 'dashboard'; }, 1500);
  } catch (e) {
    alert("Memoria Llena. Tu navegador ha llegado al límite de almacenamiento local.");
  }
};

const deleteGame = (index) => {
  if(confirm('¿Estás seguro de que deseas eliminar esta publicación permanentemente?')) {
    const gamesList = JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
    gamesList.splice(index, 1);
    localStorage.setItem('echamelosjuegos_games', JSON.stringify(gamesList));
    loadInventory();
  }
};
</script>

<style scoped>
.page-main-wide { max-width: 1500px; width: 95%; margin: 40px auto; padding: 0; min-height: 60vh; }
.account-layout { display: grid; grid-template-columns: 250px 1fr; gap: 30px; }
.account-sidebar { background-color: #0a3d3d; border-radius: 15px; padding: 20px 0; height: fit-content; box-shadow: 0 6px 15px rgba(0,0,0,0.2); }
.account-tab-btn { display: block; width: 100%; text-align: left; background: transparent; border: none; color: #cbdada; padding: 15px 25px; font-size: 15px; font-weight: 500; cursor: pointer; transition: 0.2s; border-left: 4px solid transparent; }
.account-tab-btn:hover { background-color: #135656; color: #ffffff; }
.account-tab-btn.active { background-color: #164e4e; color: #a4e5e5; border-left: 4px solid #a4e5e5; font-weight: bold; }
.divider { height: 1px; background-color: #216b6b; margin: 15px 0; }
.account-content-area { background-color: #164e4e; border-radius: 15px; padding: 40px; box-shadow: 0 6px 15px rgba(0,0,0,0.2); }
.tab-content { animation: fadeIn 0.3s ease-in-out; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }

.section-header { border-bottom: 2px solid #216b6b; padding-bottom: 10px; margin-bottom: 20px; }
.section-header h2 { color: white; margin: 0; font-size: 22px; }
.dashboard-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 30px; }
.stat-card { background-color: #0a3d3d; padding: 25px; border-radius: 15px; text-align: center; border-top: 4px solid #a4e5e5; }
.stat-card h3 { color: #cbdada; font-size: 15px; margin-bottom: 10px; font-weight: normal; }
.stat-number { font-size: 32px; font-weight: bold; color: #ffffff; margin: 0; }
.span-full { grid-column: 1 / -1; }

.form-grid-wide { display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px; }
.form-group { display: flex; flex-direction: column; }
.span-2 { grid-column: span 2; }
.span-3 { grid-column: span 3; }
.form-label { color: #cbdada; margin-bottom: 8px; font-size: 14px; font-weight: 500; }
.form-input { padding: 12px; border-radius: 8px; border: 1px solid #216b6b; background-color: #0a3d3d; color: white; outline: none; transition: border-color 0.2s; }
.form-input:focus { border-color: #a4e5e5; }
.form-input:disabled { opacity: 0.6; cursor: not-allowed; }
.form-submit { padding: 14px; border-radius: 8px; font-size: 16px; border: none; cursor: pointer; transition: 0.3s; margin-top: 10px; }

.radio-group { display: flex; gap: 25px; background: #0a3d3d; padding: 14px 20px; border-radius: 8px; border: 1px solid #216b6b; }
.radio-label { color: white; display: flex; align-items: center; gap: 8px; cursor: pointer; font-weight: 500; }
.radio-label input { accent-color: #a4e5e5; transform: scale(1.3); }

.req-builder-card { border: 1px solid rgba(164, 229, 229, 0.3); padding: 25px; border-radius: 12px; margin-top: 20px; }
.req-header { margin-bottom: 20px; }
.req-tabs { display: flex; border-bottom: 2px solid rgba(164, 229, 229, 0.2); margin-bottom: 20px; }
.req-tabs button { flex: 1; background: transparent; border: none; color: #8fb8b8; padding: 12px; font-size: 15px; font-weight: bold; cursor: pointer; transition: 0.3s; }
.req-tabs button.active { color: #a4e5e5; border-bottom: 3px solid #a4e5e5; }
.req-form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
.glass-effect { background-color: rgba(10, 61, 61, 0.5) !important; backdrop-filter: blur(5px); }
optgroup { background-color: #0d4f4f; color: #a4e5e5; font-style: normal; font-weight: bold; }
option { background-color: #0a3d3d; color: white; }

.file-upload-box { padding: 20px; background-color: #0a3d3d; border: 2px dashed #a4e5e5; color: #a4e5e5; border-radius: 8px; cursor: pointer; text-align: center; }
.image-preview-grid { display: flex; flex-wrap: wrap; gap: 15px; margin-top: 15px; }
.image-thumbnail { width: 120px; height: 120px; border-radius: 8px; background-size: cover; background-position: center; position: relative; cursor: grab; border: 2px solid transparent; transition: 0.2s; box-shadow: 0 4px 10px rgba(0,0,0,0.3); }
.image-thumbnail:active { cursor: grabbing; transform: scale(1.05); z-index: 10; }
.image-thumbnail.drag-over { border: 2px dashed #a4e5e5; opacity: 0.6; }
.cover-badge { position: absolute; bottom: 0; left: 0; width: 100%; background-color: rgba(46, 204, 113, 0.9); color: #004d00; font-size: 11px; font-weight: bold; text-align: center; padding: 4px 0; border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; }
.remove-img-btn { position: absolute; top: -8px; right: -8px; background-color: #ff4444; color: white; border: none; border-radius: 50%; width: 24px; height: 24px; font-size: 14px; font-weight: bold; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 5px rgba(0,0,0,0.5); }
.remove-img-btn:hover { background-color: #cc0000; }

.btn-orange { background-color: #ff5e00; color: white; font-weight: bold; padding: 10px 20px; border-radius: 8px; border: none; cursor: pointer; }
.btn-orange:hover { background-color: #e65500; }
.btn-success { background-color: #2ecc71 !important; color: #004d00 !important; }
.btn-outline-blue { background: transparent; border: 1px solid #a4e5e5; color: #a4e5e5; padding: 6px 12px; border-radius: 8px; cursor: pointer; transition: 0.2s; }
.btn-outline-blue:hover { background-color: #a4e5e5; color: #164e4e; font-weight: bold; }
.btn-outline-red { background: transparent; border: 1px solid #ff6b6b; color: #ff6b6b; padding: 6px 12px; border-radius: 8px; cursor: pointer; transition: 0.2s; }
.btn-outline-red:hover { background-color: #ff6b6b; color: white; font-weight: bold; }

.inventory-table { width: 100%; border-collapse: collapse; text-align: left; color: #ffffff; }
.inventory-table th { color: #a4e5e5; padding: 12px 15px; border-bottom: 2px solid #216b6b; font-weight: 600; }
.inventory-table td { padding: 15px; border-bottom: 1px solid #216b6b; font-size: 14px; }

.text-orange { color: #ff5e00; font-weight: bold; }
.text-blue { color: #3498db; font-weight: bold; }
.text-red { color: #ff6b6b; font-weight: bold; }

.review-card { background-color: #0a3d3d; padding: 20px; border-radius: 12px; margin-bottom: 20px; border-left: 4px solid #a4e5e5; }
.review-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 15px; }
.reviewer-info { display: flex; align-items: center; gap: 15px; }
.avatar { width: 40px; height: 40px; border-radius: 50%; background-color: #3498db; color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 18px; }
.reviewer-info h4 { margin: 0 0 4px 0; color: white; }
.review-date { font-size: 12px; color: #8fb8b8; }
.stars { color: #f1c40f; font-size: 18px; letter-spacing: 2px; }
.review-text { color: #cbdada; line-height: 1.6; margin-bottom: 15px; }
.review-actions { display: flex; gap: 10px; }

.checkbox-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 15px;
  background: #0a3d3d;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #216b6b;
}
.checkbox-label {
  color: #cbdada;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
}
.checkbox-label input {
  accent-color: #a4e5e5;
  transform: scale(1.3);
}

@media (max-width: 900px) {
  .account-layout { grid-template-columns: 1fr; }
  .form-grid-wide { grid-template-columns: 1fr; }
  .dashboard-stats { grid-template-columns: 1fr 1fr; }
  .span-2, .span-3, .req-form-grid { grid-column: span 1; display: flex; flex-direction: column; }
  .radio-group { flex-direction: column; gap: 10px; }
}
</style>