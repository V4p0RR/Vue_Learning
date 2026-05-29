//vuex文件 写在store文件夹里的index.js
//该文件用于创建store
import Vue from 'vue'
//引入vuex
import Vuex from 'vuex'
Vue.use(Vuex)
//准备actions  用于响应组件中的动作 业务逻辑判断以及发送请求
const actions = {
  jia(context, value) {//定义jia操作
    //两个参数，context：上下文，包含可能用到的东西 value：传入的值
    context.commit('JIA', value) //提交操作 传入mutation一般用大写，区分
  },
  jian(context, value) {
    context.commit('JIAN', value)
  },
  jiaOdd(context, value) {
    if (state.sum % 2) {
      context.commit('JIAODD', value)
    }
  },
  jiaWait(context, value) {
    setTimeout(() => {
      context.commit('JIAWAIT', value)
    }, 500)
  }
}

//准备mutations  用于操作数据state
const mutations = {
  JIA(state, value) {//第一个参数：state对象 第二个参数：传入的值
    state.sum += value
  },
  JIAN(state, value) {
    state.sum -= value
  },
  JIAODD(state, value) {
    state.sum += value
  },
  JIAWAIT(state, value) {
    state.sum += value
  },
  ADD_PERSON(state, value) {
    state.personList.unshift(value)
  },
}

//准备state  用于存储数据
const state = {
  sum: 0,
  school: 'GZU',
  name: '傻逼',
  personList: [  //配置Person数据
    {
      id: '001',
      name: '傻逼',
    },
  ]
}

//准备getters 用于将state中的数据进行加工
const getters = {
  getBig(state) {
    return state.sum * 10
  }
}

//创建并暴露store
export default new Vuex.Store({
  actions,
  mutations,
  state,
  getters,//用到的配置项都要配置
})
