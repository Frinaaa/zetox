const express = require('express')
require('./connection')
var empmodel = require('./model/employee')
var cors = require('cors')
//initialize
const app = express()
//middleware
app.use(express.json())
app.use(cors())
//api create
app.get('/', (req, res) => {
    res.send('welcome')
})
app.get('/trial',(req, res) => {
    res.send('trial message')
})

//addapi
app.post('/add',async(req, res) => {
    try {
        await empmodel(req.body).save()
        res.send("data added")
    }
    catch (error){
        console.log(error)
    }
})
app.get("/view", async (req, res) => {
    try {
        
        var data = await empmodel.find()
        res.send(data)

    }
    catch(error) {
        console.log(error)
    }
})
app.delete("/remove/:id", async (req, res) => {
    try {
        await empmodel.findByIdAndDelete(req.params.id)
        res.send("data deleted")
    }
    catch (error) {
        console.log(error)
    }
})
app.put("/update/:id", async (req, res) => {
    try {
        await empmodel.findByIdAndUpdate(req.params.id,req.body)
        res.send("data updated")
    }
    catch (error) {
        console.log(error)
    }

})
//port setting
app.listen(3004, () => {
    console.log("port is running at 3004")
})