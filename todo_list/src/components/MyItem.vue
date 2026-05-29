<template>
  <li @click="cc(todo)">
    <label>
      <input
        type="checkbox"
        :checked="todo.done"
        @change="handleCheck(todo.id)"
      />
      <span>{{ todo.title }}</span>
    </label>
    <button class="btn btn-danger" @click="handleDelete(todo.id)">删除</button>
  </li>
</template>

<script>
export default {
  name: "MyItem",
  props: ["todo", "checkTodo", "deleteTodo", "checkItem"], //接收todo对象
  methods: {
    handleCheck(id) {
      //将app中对应id的对象done值取反
      this.checkTodo(id);
    },

    handleDelete(id) {
      //删除
      if (confirm("确定删吗？？？")) {
        //confirm确定框，返回布尔值，两个选项
        this.deleteTodo(id);
      } else {
        alert("不删你点你马呢");
      }
    },
    cc(todo) {
      this.checkItem(todo);
    },
  },
};
</script>

<style scoped>
/*item*/
li {
  list-style: none;
  height: 36px;
  line-height: 36px;
  padding: 0 5px;
  border-bottom: 1px solid #ddd;
}

li label {
  float: left;
  cursor: pointer;
}

li label li input {
  vertical-align: middle;
  margin-right: 6px;
  position: relative;
  top: -1px;
}

li button {
  float: right;
  display: none;
  margin-top: 3px;
}

li:before {
  content: initial;
}

li:last-child {
  border-bottom: none;
}

li:hover {
  background-color: darkturquoise;
}

li:hover button {
  display: block;
}
</style>