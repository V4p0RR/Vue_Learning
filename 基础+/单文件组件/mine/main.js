// main.js创建vm实例 也叫入口文件
import App from './App.vue'


new Vue({
  el: '#root',
  components: {
    App,
  },
  // 可在vm实例里定义模板，index里就不用排版
  template: `   
  <App></App> 
  `,

})