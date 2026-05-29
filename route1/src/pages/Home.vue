<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div>
    <h2>Home组件内容</h2>
    <div>
      <ul class="nav nav-tabs">
        <li>
          <!-- <a class="list-group-item active" href="./home-news.html">News</a> -->
          <!--二级及以上路由to里面要写完整路径-->
          <router-link
            class="list-group-item"
            active-class="active"
            to="/home/news"
            >News</router-link
          >
        </li>
        <li>
          <!-- <a class="list-group-item" href="./home-message.html">Message</a> -->
          <router-link
            class="list-group-item"
            active-class="active"
            to="/home/message"
            >Message</router-link
          >
        </li>
      </ul>
      <!--keepalive标签 让include包含的组件保持挂载（缓存），不被销毁-->
      <!--可保留数据-->
      <!--注：include指定的是组件名，即组件里的name属性-->
      <keep-alive include="News">
        <!--只缓存News组件-->
        <!--如果包含多个，可写成  :include="['News','...',...]"-->
        <router-view></router-view>
      </keep-alive>
    </div>
  </div>
</template>

<script>
export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: "Home",
};
</script>

<style>
</style>