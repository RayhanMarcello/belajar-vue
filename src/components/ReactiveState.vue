<script setup>
import { computed, reactive } from 'vue'

const person = reactive({
  firstName: '',
  lastName: '',
})

// computed render
const fullName = computed(() => {
  return `${person.firstName} ${person.lastName}`
})

const sayHello = () => {
  person.firstName = document.getElementById('firstname').value
  person.lastName = document.getElementById('lastname').value
}
</script>

<template>
  <div>
    <input type="text" placeholder="first name" id="firstname" />
    <input type="text" placeholder="last name" id="lastname" />
    <button v-on:click="sayHello">input</button>
    <h1>hai {{ person.firstName }} {{ person.lastName }}</h1>
    <h1>{{ fullName }}</h1>
  </div>
</template>
