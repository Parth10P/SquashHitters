const express = require("express")

const app = express()

app.get("/",(res,req)=>{
    res.status(200).send("this is working we understand the work")
})
app.get("/github",(res,req)=>{
    res.send("jfwifwri")
})

app.listen(()=>{
    console.log("server is started...")
})