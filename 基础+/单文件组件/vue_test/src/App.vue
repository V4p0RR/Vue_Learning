<!-- App汇总所有的组件 -->

<template>
  <div>
    <img src="./assets/logo.png" alt="logo" />
    <MySchool></MySchool>
    <MyStudent name="傻逼"></MyStudent>
    <!--通过标签传值-->
    <!--加':'动态绑定，传的是引号里的表达式的值，能传数字-->
    <MyStudent :age="111" name="吊毛"></MyStudent>
    <h1 v-text="msg" ref="title"></h1>
    <button @click="showDOM">点我输出上方dom元素</button>
  </div>
</template>

<script>
// 引入组件
import MySchool from "./components/MySchool.vue";
import MyStudent from "./components/MyStudent.vue";

export default {
  name: "App",
  components: {
    //注册组件
    MySchool,
    MyStudent,
  },
  data() {
    return {
      msg: "操你妈",
    };
  },
  methods: {
    showDOM() {
      console.log(this.$refs.title); //vc实例里有$refs属性，装了模板里有ref属性的dom对象
    }, //ref相当于id  如果给组件标签加了，返回他的组件实例对象
  },
};
</script>

