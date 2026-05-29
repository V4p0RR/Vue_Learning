<template>
  <div id="root">
    <div class="todo-container">
      <div class="todo-wrap">
        <MyHeader :addTodo="addTodo" />
        <MyList
          :todos="todos"
          :checkTodo="checkTodo"
          :deleteTodo="deleteTodo"
          :checkItem="checkItem"
        />
        <!--把todos存在app，再传给mylist-->
        <MyFooter
          :todos="todos"
          :checkAllTodo="checkAllTodo"
          :deleteAllDone="deleteAllDone"
        />
      </div>
    </div>
  </div>
</template>

<script>
// item是list的子组件，不在这里引入
import MyFooter from "./components/MyFooter.vue";
import MyHeader from "./components/MyHeader.vue";
import MyList from "./components/MyList.vue";

export default {
  name: "App",
  components: {
    MyFooter,
    MyHeader,
    MyList,
  },
  data() {
    return {
      todos: JSON.parse(localStorage.getItem("todos")) || [], //初始化时拿到对象,如果是null返回空数组，防止报错
    };
  },
  methods: {
    addTodo(todo) {
      //添加一个todo
      this.todos.unshift(todo); //把todo存入todus
    }, //把这个方法传给myheader，然后myheader调用，就能把数据传给app

    checkTodo(id) {
      //勾选框取反 先传给mylist 再传给myitem
      this.todos.forEach((todo) => {
        if (todo.id === id) {
          todo.done = !todo.done;
        }
      });
    },

    deleteTodo(id) {
      //删除一个todo
      this.todos = this.todos.filter((todo) => todo.id !== id); //用过滤，返回一个不含对应id的数组
    },

    //全选或取消全选
    checkAllTodo(done) {
      if (done) {
        this.todos.forEach((todo) => {
          todo.done = false;
        });
      } else {
        this.todos.forEach((todo) => {
          todo.done = true;
        });
      }
    },

    deleteAllDone() {
      this.todos = this.todos.filter((todo) => {
        return !todo.done;
      });
    },

    checkItem(todo) {
      if (todo.done) {
        todo.done = false;
      } else {
        todo.done = true;
      }
    },
  },

  watch: {
    //监视todos，当改变时，把最新的todos存到本地存储
    todos: {
      deep: true, //深度监视
      handler(newValue) {
        //newValue就是最新的todos
        localStorage.setItem("todos", JSON.stringify(newValue));
      },
    },
  },
};
</script>

<style>
/*base*/
body {
  background: #fff;
}
.btn {
  display: inline-block;
  padding: 4px 12px;
  margin-bottom: 0;
  font-size: 14px;
  line-height: 20px;
  text-align: center;
  vertical-align: middle;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2),
    0 1px 2px rgba(0, 0, 0, 0.05);
  border-radius: 4px;
}
.btn-danger {
  color: #fff;
  background-color: #da4f49;
  border: 1px solid #bd362f;
}
.btn-danger:hover {
  color: #fff;
  background-color: #bd362f;
}
.btn:focus {
  outline: none;
}
.todo-container {
  width: 600px;
  margin: 0 auto;
}
.todo-container .todo-wrap {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
}
</style>
