<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <ul>
    <li>消息编号：{{ $route.query.id }}</li>
    <li>消息标题：{{ $route.query.title }}</li>
    <h3>id:{{ id }},title:{{ title }}</h3>
  </ul>
</template>

<script>
export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: "Detail",
  props: ["id", "title"], //让路由组件更方便的收到参数
};
</script>

<style>
</style>