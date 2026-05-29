<template>
  <ul>
    <li :style="{ opacity, color }">还在学Vue!</li>
    <li>news001 <input type="text" /></li>
    <li>news002 <input type="text" /></li>
    <li>news003 <input type="text" /></li>
  </ul>
</template>

<script>
export default {
  name: "News",

  data() {
    return {
      opacity: 1,
      color: "red",
    };
  },
  //原本的透明度变化写法：
  // beforeDestroy() {
  //   clearInterval(this.timer);
  // },
  // mounted() {
  //   this.timer = setInterval(() => {
  //     console.log("定时器执行+1");
  //     this.opacity -= 0.02;
  //     if (this.opacity <= 0) {
  //       this.opacity = 1;
  //     }
  //   }, 16);
  // },

  //两个路由组件独有的生命周期钩子：
  //用于捕获路由组件的激活状态
  activated() {
    //激活
    //当前组件出现在面前时，activated被调用
    this.timer = setInterval(() => {
      this.opacity -= 0.02;
      if (this.opacity <= 0) {
        this.opacity = 1;
      }
    }, 16);
  },

  deactivated() {
    //失活
    //当前组件从面前消失时，deactivated被调用
    clearInterval(this.timer);
  },
};
</script>

<style>
</style>