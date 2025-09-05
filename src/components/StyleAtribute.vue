<script setup>
import { ref } from 'vue'

const red = ref(false)
const bold = ref(false)

const toggleRed = () => {
  red.value = !red.value
}

const toggleBold = () => {
  bold.value = !bold.value
}
</script>

<template>
  <p :class="{ red: red, bold: bold }">red bold</p>
  <button v-on:click="toggleRed">red text</button> <br />
  <button v-on:click="toggleBold">bold text</button>
</template>

<style>
.red {
  color: red;
}

.bold {
  font-weight: bold;
}
</style>
