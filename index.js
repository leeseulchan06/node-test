const express = require('express') 

const app = express()
// localhost:3000
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World')
})
// params
app.get('/user/:id', (req, res) => {
    // const q = req.params
    // console.log(q.id)
    // const q = req.query
    // console.log(q.q)
    // console.log(q.name)
    // console.log(q.age)
    // res.json({'userid' : q.name})
})

  app.get('/sound/:name', (req, res) => {
    const { name } = req.params
    
if(name == "dog"){
  res.json({'sound':'멍멍'})
}else if (name == "cat"){
  res.json({'sound':'야옹'})
}else if (name == "pig"){
  res.json({'sound':'꿀꿀'})
}else {
  res.json({'soung':'알수없음'})
}

  
  })

app.listen(port, () => {
  console.log('server')
})
