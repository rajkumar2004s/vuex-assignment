<script setup>
import { useStore } from 'vuex'
import ProductCard from './ProductCard.vue'
import { computed, onMounted } from 'vue'

const store = useStore()

const products = computed(() => store.getters.allProducts)
const loading = computed(() => store.state.loading)
const error = computed(() => store.state.error)

onMounted(() => {
  store.dispatch('fetchData')
})
</script>

<template>
  <div v-if="loading" class="loading-container">
    <div class="spinner"></div>
    <p>Loading...</p>
  </div>

  <div v-else-if="error">
    <p style="color: red">{{ error }}</p>
  </div>

  <div v-else>
    <div class="nav">
      <h1>Products</h1>
      <router-link to="/cart">
        <button class="cart">Cart</button>
      </router-link>
    </div>
    <div class="card">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
  </div>
</template>

<style scoped>
h1 {
  margin-bottom: 1rem;
}
.nav {
  display: flex;
  gap: 100px;
  justify-content: space-around;
}
.cart {
  background-color: yellow;
  width: 120px;
  height: 50px;
  margin: 20px;
}
.card {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 10px;
}
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  padding-top: 300px;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #ccc;
  border-top: 4px solid #42b983;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 0.5rem;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
