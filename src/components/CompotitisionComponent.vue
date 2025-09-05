<script setup>
import { ref } from 'vue'

const name = ref('marcello')
const show = ref(false)

const showToggle = () => {
  show.value = !show.value
}
</script>

<template>
  <button @click="showToggle">
    {{ show ? 'hide name' : 'show name' }}
  </button>

  <h1 v-if="show">{{ name }}</h1>
</template>
