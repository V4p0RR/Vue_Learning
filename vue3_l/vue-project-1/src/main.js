import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'
import UserInfo from './components/UserInfo.vue'
//1.配置路由规则
const routes = [
  { path: '/', redirect: '/test' },
  { path: '/test', component: UserInfo }
]
//2.创建路由器
const router = createRouter({
  history: createWebHistory(),
  routes
})
//3.加载路由器
const app = createApp(App)
app.use(router)
app.mount('#app')
