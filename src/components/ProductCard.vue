<template>
  <div class="card">
    <img :src="product.image" class="img" />
    <p class="p">{{ product.title }}</p>
    <p>{{ product.price }}</p>
    <button @click="addToCart(product.image, product.title, product.price)">Add to cart</button>
  </div>
</template>

<script setup>
const props = defineProps(['product'])
import { useStore } from 'vuex'
const store = useStore()
const addToCart = (img, title, price) => {
  store.commit('ADDTOCART', { img, title, price })
  alert(` Product is added to you cart`)
}
</script>
<style scoped>
.img {
  width: 120px;
  height: 120px;
}
.card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: rgb(145, 222, 222);
  gap: 10px;
  width: 180px;
}
p {
  width: 120px;
}
</style>
