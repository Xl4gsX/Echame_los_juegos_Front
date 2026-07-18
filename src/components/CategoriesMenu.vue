<template>
  <div class="ui-panel categories-menu">
    <div class="cat-section">
      <span class="cat-header">Géneros</span>
      <div class="cat-submenu">
        <button @click="filterByCategory('Acción')">Acción</button>
        <button @click="filterByCategory('Aventura')">Aventura</button>
        <button @click="filterByCategory('RPG')">RPG</button>
        <button @click="filterByCategory('Carreras')">Carreras</button>
        <button @click="filterByCategory('Simulación')">Simulación</button>
        <button @click="filterByCategory('Retro')">Retro / Clásicos</button>
      </div>
    </div>
    
    <div class="cat-section">
      <span class="cat-header">Formatos</span>
      <div class="cat-submenu">
        <button @click="filterByFormat('digital')">Clave Digital</button>
        <button @click="filterByFormat('fisico')">Copia Física</button>
      </div>
    </div>

    <div class="cat-section">
      <span class="cat-header">Especiales</span>
      <div class="cat-submenu">
        <button @click="filterByCategory('Coleccionables')">Coleccionables y Merch</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();
const emit = defineEmits(['closePanel']);

const filterByCategory = (cat) => {
  router.push({ path: '/', query: { category: cat } });
  emit('closePanel');
};

const filterByFormat = (fmt) => {
  router.push({ path: '/', query: { format: fmt } });
  emit('closePanel');
};
</script>

<style scoped>
.categories-menu {
  top: 65px;
  left: 24px;
  width: 220px;
  padding: 12px 8px;
}

.cat-section {
  margin-bottom: 12px;
}

.cat-section:last-child {
  margin-bottom: 0;
}

.cat-header {
  display: block;
  width: 100%;
  text-align: left;
  color: #ea580c;
  font-weight: 900;
  padding: 8px 16px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: default;
}

.cat-submenu button {
  display: block;
  width: 100%;
  text-align: left;
  background: transparent;
  border: none;
  color: #b5bac1;
  padding: 10px 16px 10px 24px;
  font-size: 14px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}

.cat-submenu button:hover {
  background-color: #41434a;
  color: #ffffff;
}
</style>