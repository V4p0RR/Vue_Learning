<template>
  <div class="demo">
    <h1>{{ msg }}</h1>
    <h2 @click="showName">学生名称：{{ name }}</h2>
    <h2>学生年龄：{{ age }}</h2>
    <hr />
  </div>
</template>

<script>
//引入混合
import { mixin } from "./mixin"; //分别暴露的引用方法
export default {
  name: "MyStudent",
  data() {
    return {
      msg: "学生信息：",
    };
  },

  //定义props属性，代表要接收的数据,存在vc里

  // 简单接收  不能限制条件
  //props: ["name", "age"],

  //对数据类型限制
  // props: {
  //
  //   name: String,
  //   age: Number,
  // },

  //完整写法 类型限制，默认值指定，必要性限制
  props: {
    name: {
      type: String, //类型限定
      require: true, //限制必须传
    },
    age: {
      type: Number,
      default: 99, //如果不传，默认值为99
    },
  },
  //注：不能直接修改传进来的值，要用this.xxx=xxx保存在vc，再改
  //vue会先配置props里的数据，再配置data里的数据，所以data里可获取props里的值

  mixins: [mixin], //使用混合格式
};
</script>


<!-- 局部的，意思是这个style标签只负责这个组件的样式，就可以和别的组件中类名重复了 -->
<style scoped>
/* 在app.vue中使用也会限制style只有当前组件才生效 */
/* 类名不要和别的组件的类名冲突 ,用scoped可以解决*/
.demo {
  background-color: skyblue;
}
</style>
