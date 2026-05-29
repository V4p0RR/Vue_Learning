<template>
  双向绑定测试：{{ str }}
  <br />
  <button v-on:click="addClick">点击次数+1</button>
  点击次数:{{ clicks }}
  <hr />

  <h1>个人信息收集</h1>
  姓名：<input type="text" v-model="user.name" /> <br />
  年龄: <input type="number" v-model="user.age" /> <br />
  性别：<input type="radio" value="男" v-model="user.sex" />男<br /><input
    type="radio"
    value="女"
    v-model="user.sex"
  />女<br />
  爱好：<select v-model="user.hobby">
    <option>跑步</option>
    <option>篮球</option>
    <option>起飞</option>
  </select>
  <br />
  技术: <input type="text" v-model="ability" /><button @click="addAbility">
    提交
  </button>
  <button @click="showUser">显示个人信息</button>
  <hr />
  <div class="user" v-if="showUserIf">
    <h1>个人信息汇总</h1>
    姓名：{{ user.name }} <br />
    年龄:{{ user.age }}<br />
    性别：{{ user.sex }}<br />
    爱好：{{ user.hobby }}<br />
    技能：<span v-for="skill in user.skills" :key="skill">{{ skill }} </span>
  </div>
</template>


<script >
export default {
  data() {
    return {
      str: "张三",
      clicks: 0,
      user: {
        name: "",
        age: 0,
        sex: 1,
        hobby: "",
        skills: ["java", "python", "c++"],
      },
      ability: "",
      showUserIf: false,
    };
  },
  methods: {
    addClick() {
      this.clicks += 1;
    },
    addAbility() {
      this.user.skills.push(this.ability);
    },
    showUser() {
      this.showUserIf = !this.showUserIf;
    },
  },
};
</script>


<style scoped>
.user {
  background: blueviolet;
}
.user span {
  background: aqua;
  color: yellow;
  margin-left: 10px;
  border: 1px;
  border-radius: 5px;
}
</style>
