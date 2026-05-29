<template>
  <div class="todo-footer" v-show="total">
    <!--只有存在任务时才展示底部-->
    <label>
      <input
        type="checkbox"
        :checked="isAllDone"
        @change="checkAll(isAllDone)"
      />
    </label>
    <span>
      <span>已完成{{ doneTotal }}</span> / 全部{{ total }}
    </span>
    <button class="btn btn-danger" @click="deleteAll">清除已完成任务</button>
  </div>
</template>

<script>
export default {
  name: "MyFooter",
  props: ["todos", "checkAllTodo", "deleteAllDone"], //接受todos
  computed: {
    total() {
      return this.todos.length;
    },
    doneTotal() {
      //条件统计
      //reduce函数：数组有几个元素就执行几次，返回最后一次调用的返回值，后面跟初值
      //两个参数，pre：上一次调用的返回值,第一次是0
      //current:当前的数组项
      return this.todos.reduce(
        (pre, current) => pre + (current.done ? 1 : 0),
        0
      );
    },

    isAllDone() {
      return this.doneTotal === this.total && this.doneTotal !== 0;
    },
  },
  methods: {
    checkAll(d) {
      this.checkAllTodo(d);
    },

    deleteAll() {
      if (confirm("确定吗？Are you sure??")) {
        this.deleteAllDone();
      } else {
        alert("那你瞎几把乱点");
      }
    },
  },
};
</script>

<style scoped>
/*footer*/
.todo-footer {
  height: 40px;
  line-height: 40px;
  padding-left: 6px;
  margin-top: 5px;
}

.todo-footer label {
  display: inline-block;
  margin-right: 20px;
  cursor: pointer;
}

.todo-footer label input {
  position: relative;
  top: -1px;
  vertical-align: middle;
  margin-right: 5px;
}

.todo-footer button {
  float: right;
  margin-top: 5px;
}
</style>