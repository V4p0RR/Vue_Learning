<template>
  <div class="todo-header">
    <input
      type="text"
      placeholder="请输入你的任务名称，按回车键确认"
      @keyup.enter="add"
    />
  </div>
</template>

<script>
import { nanoid } from "nanoid"; //nanoid是分别暴露
export default {
  name: "MyHeader",
  props: ["addTodo"],
  methods: {
    add(e) {
      if (!e.target.value.trim()) {
        return alert("输入为空！cnm！"); //去掉前后空格，并判断如果输入为空，则返回
      }
      //获取回车键输入的元素，并将其包装成todo对象,传给app
      //使用nanoid包生成唯一字符串
      const todo = { id: nanoid(), title: e.target.value, done: false };
      this.addTodo(todo); //传给App
      e.target.value = ""; //接收完给表单置空
    },
  },
};
</script>

<style scoped>
/*header*/
.todo-header input {
  width: 560px;
  height: 28px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 4px 7px;
}

.todo-header input:focus {
  outline: none;
  border-color: rgba(82, 168, 236, 0.8);
  box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.075),
    0 0 8px rgba(82, 168, 236, 0.6);
}
</style>