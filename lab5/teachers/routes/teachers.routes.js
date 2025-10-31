const express=require('express');
const teachersrouter=expreess.teachersrouter();
teachersrouter.get("/get",(req,res)=>{
    res.send("getting teachers details");
})
teachersrouter.save("/save",(req,res)=>{
    res.send("saving teachers details");
})
module.exports=teachersrouter;