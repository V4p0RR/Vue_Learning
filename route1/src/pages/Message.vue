<template>
  <div>
    <ul>
      <li v-for="message in messageList" :key="message.id">
        <!--跳转路由并携带query参数，to的字符串写法-->
        <!-- <router-link
          :to="`/home/message/detail?id=${message.id}&title=${message.title}`"
          >{{ message.title }}</router-link
        >&nbsp;&nbsp; -->

        <!--跳转路由并携带query参数，to的对象写法-->
        <router-link
          :to="{
            name: 'detail', //可以直接用路由的名字代替路径,但是to要写成对象形式
            query: {
              id: message.id,
              title: message.title,
            },
          }"
        >
          {{ message.title }} </router-link
        >&nbsp;&nbsp;
        <!--编程式路由导航 脱离了routerlink标签-->
        <button @click="pushShow(message)">push查看</button>
        <button @click="replaceShow(message)">replace查看</button>
      </li>
    </ul>
    <hr />
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  name: "Message",
  data() {
    return {
      messageList: [
        { id: "001", title: "消息001" },
        { id: "002", title: "消息002" },
        { id: "003", title: "消息003" },
      ],
    };
  },

  methods: {
    pushShow(message) {
      this.$router.push({
        name: "detail", //和to里面的一致 要把message传进来，不然访问不到
        query: {
          id: message.id,
          title: message.title,
        },
      });
    },
    replaceShow(message) {
      this.$router.replace({
        name: "detail",
        query: {
          id: message.id,
          title: message.title,
        },
      });
    },
  },
};
</script>

<style>
</style>