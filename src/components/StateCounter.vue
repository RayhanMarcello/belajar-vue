<script setup>
import { ref } from 'vue'

// reactiveState
const count = ref(0)

const visibleText = () => {
  const visible = ref(true)
  if (count.value > 0) {
    visible.value
  } else !visible.value
}

const handleCount = () => {
  count.value++
}
</script>

<template>
  <div>
    <button v-on:click.prevent="handleCount">count button</button>
    <h1 v-if="visibleText">{{ count }}</h1>
  </div>
</template>
