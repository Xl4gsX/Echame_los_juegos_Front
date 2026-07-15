<template>
  <div class="ui-panel categories-menu">
    <div class="cat-section">
      <button class="cat-header">Géneros</button>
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
      <button class="cat-header">Formatos</button>
      <div class="cat-submenu">
        <button @click="filterByFormat('digital')">Clave Digital</button>
        <button @click="filterByFormat('fisico')">Copia Física</button>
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
  padding: 8px;
}
.cat-section {
  position: relative;
}
.cat-header {
  display: block;
  width: 100%;
  text-align: left;
  background: transparent;
  border: none;
  color: #ffffff;
  padding: 12px 16px;
  font-size: 14px;
  border-radius: 8px;
  cursor: pointer;
}
.cat-header:hover {
  background-color: #216b6b;
}

.cat-submenu button {
  display: block;
  width: 100%;
  text-align: left;
  background: transparent;
  border: none;
  color: #cbdada;
  padding: 8px 16px 8px 28px;
  font-size: 13px;
  border-radius: 8px;
  cursor: pointer;
}
.cat-submenu button:hover {
  background-color: #216b6b;
  color: #ffffff;
}
</style>