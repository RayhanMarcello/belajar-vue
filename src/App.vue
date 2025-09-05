<script setup>
import Directive from './components/DirectiveComponents.vue'
import MainButton from './components/MainButton.vue'
import OptionComponents from './components/OptionComponents.vue'
// import CompotitisionComponent from './components/CompotitisionComponent.vue'
import AtributeBinding from './components/AtributeBinding.vue'
import StateCounter from './components/StateCounter.vue'
import ReactiveState from './components/ReactiveState.vue'
import StyleAtribute from './components/StyleAtribute.vue'
import ConditionalRendering from './components/ConditionalRendering.vue'
</script>

<template>
  <MainButton />
  <h1>hello world</h1>
  <OptionComponents />
  <XXX />
  <!-- directive -->
  <Directive />
  <AtributeBinding />
  <!-- state -->
  <StateCounter />
  <!-- reactiveState -->
  <ReactiveState />
  <!-- styleAtribute -->
  <StyleAtribute />
  <!-- conditionalRendering -->
  <br />
  <br />
  <ConditionalRendering />
</template>

<style scoped></style>
