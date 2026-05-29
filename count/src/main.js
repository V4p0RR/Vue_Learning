import Vue from 'vue'
import App from './App.vue'
import store from './store' //引入store 默认引入index
Vue.config.productionTip = false

new Vue({
  render: h => h(App),
  store,
}).$mount('#app')
