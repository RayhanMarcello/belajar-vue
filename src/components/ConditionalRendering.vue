<script setup>
import { ref } from 'vue'

const namaSiswa = ref('')
const nilai = ref()

const inputNama = () => {
  namaSiswa.value = document.getElementById('InputSiswa').value
}

const handleNilaiSiswa = () => {
  nilai.value = document.getElementById('nilaiSiswa').value
}
</script>

<template>
  <div>
    <input type="text" placeholder="masukan nama siswa" id="InputSiswa" />
    <button v-on:click="inputNama">input</button>
    <input type="number" name="masukan nilai" placeholder="masukan nilai siswa" id="nilaiSiswa" />
    <button v-on:click="handleNilaiSiswa">input nilai</button>
    <h1>{{ namaSiswa }} {{ nilai }}</h1>
    <h1 v-if="nilai > 75">lulus</h1>
    <h1 v-else-if="nilai < 75">remidial</h1>
  </div>
  <div>
    <video controls width="640" height="360">
      <source src="/videos/RBT.mp4" type="video/mp4" />
    </video>
  </div>
</template>
