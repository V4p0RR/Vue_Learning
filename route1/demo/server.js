//使用npm run build 吧vue项目打包成dist
//然后放到后端的static文件夹里
//然后本地部署
const express = require('express')

const app = express()

app.use(express.static(__dirname + '/static')) //注册静态资源

app.get('/person', (req, res) => {
  res.send({
    name: '傻逼',
    age: 18,
  })
})

app.listen(8080, (err) => {
  if (err) {
    console.log(err)
  }
  else {
    console.log('服务器启动成功，')
  }
})