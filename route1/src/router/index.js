//该文件专门用于创造整个应用的路由器 放在router的index.js中
import VueRouter from 'vue-router'
//引入用到的组件
import About from '../pages/About.vue'
import Home from '../pages/Home.vue'
import News from '../pages/News.vue'
import Message from '../pages/Message.vue'
import Detail from '../pages/Detail.vue'

//创建并暴露一个路由器
const router = new VueRouter({
  //服务器默认开启哈希模式
  //即网址里有#  #后面的东西都不会传给服务器
  //history模式没有哈希值
  //可通过mode改变模式  hash或history
  //hash模式兼容性较强
  //history模式刷新会404，需要后端来匹配路径
  mode: 'hash',
  routes: [
    {
      name: 'about',    //给路由起名字,可以简化路由的跳转
      path: '/about',    //一级路由 路径里要加/
      component: About,
      //meta属性：能放一些自定义的属性
      meta: { title: '关于' },
    },

    {
      name: 'home',
      path: '/home',
      component: Home,
      meta: { title: '主页' },
      children: [  //二级路由 路径里不用加/
        {
          name: 'news',
          path: 'news',
          component: News,
          meta: { isAuth: true, title: '新闻' },//isAuth是否设权
        },

        {
          name: 'message',
          path: 'message',
          component: Message,
          meta: { isAuth: true, title: '消息' },//isAuth是否设权
          children: [
            {
              name: 'detail',
              path: 'detail',
              component: Detail,
              meta: { isAuth: true, title: '详情' },
              //props属性：让路由组件更方便的收到参数
              // props: {  props的对象写法:
              //   所有键值对都会以props形式传给detail组件
              //   a: 1,
              //   b: 'hello!'
              //   用的少，传递的是死数据
              // }

              //props的布尔值写法 若布尔值为真，就会把该路由收到的所有params参数以props形式传给details组件
              // props: true,

              //props的函数写法 把返回值以props形式传给details
              props($route) {  //回调函数，参数是$route
                return { id: $route.query.id, title: $route.query.title }
              },
              //独享路由守卫 只有前置，没有后置
              // beforeEnter(to, from, next) {
              //里面跟全局守卫的写法一样
              //}
            }
          ]
        }
      ]
    },

  ]
})

//beforeEach函数：在每一次路由切换之前和初始化之前都调用
//全局前置路由守卫
router.beforeEach((to, from, next) => {
  //回调函数有三个参数：
  //to：要去哪 from：来自哪 next()：放行
  //设置访问news或message才限制
  if (
    //to.path === '/home/news' || to.path === '/home/message'
    //也可以用路由的名字
    to.meta.isAuth) {
    //判断是否需要鉴权
    if (localStorage.getItem('school') === 'GZU') {
      next()
    }
    else {
      alert('你没有权限查看！')
    }
  }
  else {
    next()
  }
})

//全局后置路由守卫
//初始化的时候和每次路由切换之后调用 没有next参数
//可用于改网页标题
router.afterEach((to, from) => {
  document.title = to.meta.title || 'route_test'
})


export default router