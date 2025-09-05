<script setup>
const hello = 'hellow'
const classHello = 'classHellow'
const id = 'idHellow'

const planText = 'halo cello'

const handleClick = () => {
  return alert('rayhan ngoding nih')
}

const attribut = {
  id: 1,
  class: 'ini aribut',
}
</script>

<template>
  <h1 :id :class="classHello">{{ hello }}</h1>
  <h1 v-bind="attribut">{{ planText }}</h1>
  <button v-on:click="handleClick">click kak</button>
</template>
