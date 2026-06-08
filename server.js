const express = require("express");
const app = express();


app.get("/",(req,res)=>{
    res.send("backend is working fine");
})


app.listen(8001,()=>{
    console.log("server is running");
})