export const mixin = {  //分别暴露，引用时用花括号
  methods: {
    showName() {
      alert(this.name);
    },
  },
  mounted() {  //混合可以放组件共有的东西
    console.log('MyStudent组件挂载完毕')
  },
}

export const mixin2 = {
  methods: {
    showName() {
      alert(this.schoolName);
    },
  },
  data() {
    return {
      schoolName: "贵州大学",
      schoolAddress: "花溪",
    };
  }
}