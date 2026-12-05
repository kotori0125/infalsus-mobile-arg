import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import './assets/style.css'
import { vRipple } from './directives/ripple.js'

const app = createApp(App)
app.use(router)
app.directive('ripple', vRipple)
app.mount('#app')
