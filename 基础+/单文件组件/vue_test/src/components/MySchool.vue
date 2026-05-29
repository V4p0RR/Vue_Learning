<!--组件的结构标签-->
<template>
  <div class="demo">
    <!-- template标签和非单文件的要求一致，只是少了`` -->
    <h1 @click="showName">学校名称：{{ schoolName }}</h1>
    <h1>学校地址：{{ schoolAddress }}</h1>
    <button @click="showName">点我提示学校名</button>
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
};
</script>


<!--组件的样式-->
<style scoped>
.demo {
  background-color: red;
}
</style>