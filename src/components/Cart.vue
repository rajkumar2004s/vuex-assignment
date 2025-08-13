<template>
  <div>
    <h1>Your Cart</h1>
    <div v-if="carts.length === 0">
      <h1 class="ca">CART IS EMPTY</h1>
    </div>
    <div v-else>
      <div class="c">
        <div v-for="(item, index) in carts" :key="index" class="cart-item">
          <img :src="item.img" class="cart-img" />
          <p>{{ item.title }}</p>
          <p>${{ item.price }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const carts = computed(() => store.state.cart)
</script>

<style scoped>
.ca {
  text-align: center;
  padding-top: 150px;
}
.cart-item {
  gap: 1rem;
  align-items: center;
  margin-bottom: 1rem;
  background-color: aqua;
  width: 200px;
  height: auto;
  padding: 10px;
}
.cart-img {
  width: 140px;
  height: 140px;
}
.c {
  display: flex;
  gap: 10px;
}
</style>
