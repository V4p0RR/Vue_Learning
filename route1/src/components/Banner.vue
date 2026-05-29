<template>
  <div class="col-xs-offset-2 col-xs-8">
    <div class="page-header">
      <h2>Vue Router Demo</h2>
      <button @click="back">后退</button>
      <button @click="forward">前进</button>
      <button @click="go">前进两步</button>
      <button @click="setGZU">点我传送到GZU</button>
      <button @click="deleteGZU">点我逃离GZU</button>
    </div>
  </div>
</template>

<script>
export default {
  name: "Banner",
  methods: {
    back() {
      this.$router.back();
    },
    forward() {
      this.$router.forward();
    },
    go() {
      this.$router.go(2);
      //go()传入一个数字，正数代表连续前进几步，负数代表连续后退几步
    },
    setGZU() {
      localStorage.setItem("school", "GZU");
    },
    deleteGZU() {
      localStorage.clear();
    },
  },
};
</script>

<style scoped>
button {
  margin-left: 5px;
}
</style>