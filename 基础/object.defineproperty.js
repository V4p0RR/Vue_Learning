let person = {
  name: 'sb',
  sex: 'male',
}
let number = 19
Object.defineProperty(person, 'age', {
  //value: 18,
  enumerable: true,  //让添加的属性是否可被遍历到 默认false
  //writable: false, //让添加的属性是否可被修改 默认false
  //configurable: false, //让添加的属性是否可被删除 默认false

  //当有人读取age属性时 //get函数(getter)会被调用，返回值就是age的值
  //即当person.age时
  get: function () {
    return number    //可动态修改age值
  },
  //当有人修改age属性时，set函数(setter)会被调用,且会收到修改的具体值
  //即当person.age=...时
  set(value) {
    console.log('有人修改了age属性，且值是', value)
    number = value
  }

})

console.log(person)//输出对象的所有属性名