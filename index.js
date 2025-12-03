//1.npm init
//2.npm i express
//3.import the express
var express = require("express");
var cors = require("cors")
// calling the db file
require("./db");
//import moddel
var student = require("./model/student")
//port assign

var port = 3000;
var app = express();

//middleware
app.use(express.json())
app.use(cors())
//api
app.post('/',async(req,res)=>{
    await student(req.body).save();
    res.send("data added")
})
app.get("/",async(req, res)=>{
        var data = await student.find();
        res.send(data)
    })
    //api to get particular document from the collection
    app.get('/:id',async(req,res)=>{
        var user = await student.findById(req.params.id);
        res.send(user);
    })
    //api to delete particular document
    app.delete('/:id',async(req,res)=>{
        await student.findByIdAndDelete(req.params.id);
        res.send("data deleted");
    })
    //api to update a document~
    app.put('/:id',async(req,res)=>{
        await student.findByIdAndUpdate(req.params.id, req.body);
    res.send("data updated");    });


//app.get('/path',callback fun (req,res)=>{})
    app.get("/",async(req, res)=>{
        await res.send("welcome")
    })
     app.get("/login",async(req, res)=>{
        await res.send("welcome login")
    })


//port connecting
app.listen(port,()=>{
    console.log(`server is running in port ${port}`)

})