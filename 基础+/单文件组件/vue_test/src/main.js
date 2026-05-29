import Vue from 'vue' //模糊引入，默认引入精简版的vue，缺少了一些东西，如模板解析器
//导致不能解析template，要用render函数来渲染
//或者引入完全版的vue 叫vue.js
//完整版import Vue from '../node_modules/vue/dist/vue'

//全局混合 在入口文件引入
import { mixin, mixin2 } from './components/mixin'
Vue.mixin(mixin)  //用mixin函数挂载到Vue上
Vue.mixin(mixin2)

import App from './App.vue'

//引入插件
import plugins from '../plugins'

Vue.use(plugins) //应用插件

Vue.config.productionTip = false

let a = 1
new Vue({
  render: h => h(App),  //将app组件放入容器中,render精简写法


  //render完整写法：
  // render(createElement) {
  //   return createElement('h1', '你好')
  // },


}).$mount('#app')  //即el:'#app'

//运行serve后首先调用main.js，即入口文件
//如果要改默认配置，要添加和package.json同级的vue.config.js文件
//例如禁用eslint