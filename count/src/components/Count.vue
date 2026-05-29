<template>
  <div id="demo">
    <h1>当前和为:{{ sum }}</h1>
    <h3>当前和放大十倍为：{{ getBig }}</h3>
    <h2>我在{{ school }},我是{{ name }}</h2>
    <select v-model.number="n">
      <!--转换成数字型-->
      <option value="1">1</option>
      <option value="2">2</option>
      <option value="3">3</option>
    </select>
    <button @click="increment(n)">+</button>
    <button @click="decrement(n)">-</button>
    <button @click="incrementOdd(n)">当前和为奇数再加</button>
    <button @click="incrementWait(n)">等一等再加</button>
    <h3 style="color: red">下方人员列表总人数是：{{ personList.length }}</h3>
    <!--利用vuex能实现组件间数据共享-->
  </div>
</template>

<script>
import { mapState, mapGetters, mapMutations, mapActions } from "vuex"; //引入可以帮助生成路径的函数
export default {
  name: "Count",
  data() {
    return {
      n: 1,
    };
  },
  methods: {
    //借助函数生成对应的方法：
    /* increment() {
      //this.$store.dispatch("jia", this.n); //用dispatch操作数据 传给actions
      this.$store.commit("JIA", this.n); //如果没有别的操作，可以直接commit提交给mutations处理
    },
    decrement() {
      this.$store.dispatch("jian", this.n);
    },*/
    //以上可写成：  （mutations方法）
    /*对象写法：*/ ...mapMutations({ increment: "JIA", decrement: "JIAN" }),
    //必须在点击事件里就传参，不然默认传事件
    //生成的方法中会调用commit联系mutation

    //数组写法：（仅限同名）
    //...mapMutations(['JIA','JIAN'])
    //注：上面点击事件里的函数也要改名
    /************************************************* */
    /*incrementOdd() {
      this.$store.dispatch("jiaOdd", this.n);
    },
    incrementWait() {
      this.$store.dispatch("jiaWait", this.n);
    },*/
    //以上可写成：  （actions方法）
    /*对象写法： */ ...mapActions({
      incrementOdd: "jiaOdd",
      incrementWait: "jiaWait",
    }),
    //也需要提前传参
    //数组写法:...mapActions(['jiaOdd','jiaWait'])
    //上面也需要改名
  },
  computed: {
    //数据调用：
    //mapState:
    //对象写法：...mapState({ school: "school", name: "name" }),
    //mapState仅限state中的数据
    //数组写法简写：（常用）
    ...mapState(["school", "name", "sum", "personList"]),

    //mapGetters:
    //对象写法：
    //...mapGetters({ getBig: "getBig" }),
    //数组写法：
    ...mapGetters(["getBig"]),
  },
};
</script>

<style scoped>
#demo {
  margin-left: 5px;
}
button {
  margin-left: 5px;
}
</style>