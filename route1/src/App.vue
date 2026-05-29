<template>
  <div id="app">
    <div class="row">
      <Banner />
    </div>
    <div class="row">
      <div class="col-xs-2 col-xs-offset-2">
        <div class="list-group">
          <!-- <a class="list-group-item active" href="./about.html">About</a>
          <a class="list-group-item" href="./home.html">Home</a> 
          原始使用a标签进行跳转 -->

          <!--使用router-link和to/进行路由切换-->
          <!--actice-class=active 当激活时切换样式-->
          <router-link
            class="list-group-item"
            :replace="true"
            active-class="active"
            to="/about"
            >About</router-link
          >
          <router-link
            class="list-group-item"
            :replace="true"
            active-class="active"
            to="/home"
            >Home</router-link
          >
          <!--replace属性：让当前页签不能后退-->
        </div>
      </div>
      <div class="col-xs-6">
        <div class="panel">
          <div class="panel-body"></div>
          <!--指定组件的呈现位置-->
          <router-view></router-view>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Banner from "./components/Banner.vue";
export default {
  name: "App",
  components: {
    Banner,
  },
};
</script>

<style>
</style>
