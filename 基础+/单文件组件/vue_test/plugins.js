//插件用plugin.js装 必须包含install方法 记得暴露
//要在main.js里，创建vm前引入
export default {
  install(Vue) {
    //（vm，vc都能用）
    //插件可以添加：
    //全局过滤器：Vue.filter(...)
    //定义全局指令:Vue.directive(...)
    //定义混入:Vue.mixin(...)
    //给vue原型上添加属性或方法:Vue.prototype.$myMethod = function(){...}
    //......
  },
}
//只有一个项目推荐默认暴露