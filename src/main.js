import { createApp } from 'vue'
import App from './App.vue'
import CompotitisionComponent from './components/CompotitisionComponent.vue'

const app = createApp(App)

app.mount('#app')

app.component('XXX', CompotitisionComponent)
