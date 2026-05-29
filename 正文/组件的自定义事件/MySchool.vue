<!--组件的结构标签-->
<template>
  <div class="demo">
    <!-- template标签和非单文件的要求一致，只是少了`` -->
    <h1 @click="showName">学校名称：{{ schoolName }}</h1>
    <h1>学校地址：{{ schoolAddress }}</h1>
    <button @click="showName">点我提示学校名</button>
    <student v-on:test="demo1">test1</student>
    <!--设置自定义事件 给student的vc实例绑定 当test触发，demo1被调用-->
    <button @click="spark">触发</button>
  </div>
</template>


<!-- 组件的交互相关的代码（数据，方法） -->
<script>
//引入混合
import { mixin2 } from "./mixin";
export default {
  //默认暴露 常用 直接省略vue.extend，暴露配置对象
  name: "MySchool", //与文件名一致

  mixins: [mixin2], //使用混合

  methods: {
    demo1(name) {
      console.log("demo1", name); //可接收参数
    },

    spark() {
      this.$emit("test", this.name); //触发自定义事件 参数是自定义事件和要传的数据
    },
  },
};
</script>


<!--组件的样式-->
<style scoped>
.demo {
  background-color: red;
}
</style>