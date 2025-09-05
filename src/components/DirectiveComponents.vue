<script setup>
const isLoading = true
const buttonAttr = {
  disable: isLoading,
  class: '2-xl',
}

const text = '<h2>ini pake directive<h2>'

const renderIsLoading = () => {
  if (isLoading) {
    return 'loading'
  } else {
    return 'submit'
  }
}

const handleButtonClick = () => {
  return console.log('berhasil tanpa reload')
}

const url = {
  attr: 'href',
  link: '/home',
}
</script>

<template>
  <!-- dinamic argument -->
  <a :[url.attr]="url.link">
    <button v-on:click.prevent v-bind="buttonAttr" :id="`id-${1}`">
      {{ renderIsLoading() }}
    </button>
  </a>

  <!-- modifier -->
  <button v-on:click.prevent="handleButtonClick">prevent button</button>
  <div v-html="text"></div>
</template>

<style scoped></style>
