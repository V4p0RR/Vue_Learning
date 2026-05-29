## school组件本质上是一个名为VueComponent的构造函数，由Vue.extend定义

## vue解析到<school>标签时会自动创建school组件的实例，即执行new VueComponent(options)

## 每次调用Vue.extend 返回的都是一个全新的VueComponent

## 组件实例对象vc，vue实例对象vm

## 组件配置中，this指向vc，new vue配置中，this指向vm

## 内置关系：VueComponent.prototype.__proto__===Vue.prototype 可以让vc访问到vue原型上的属性和方法