const express = require("express");
const postModel = require("./model/post.model.js");
const uploadFile = require("./service/storage.service.js")
const multer = require("multer");
const cors = require("cors");
const app = express();
app.use(cors())
app.use(express.json());

const upload = multer({storage : multer.memoryStorage()})


app.post("/create-post",upload.single("image"),async(req,resp)=>{

    console.log(req.body)
    console.log(req.file)

    const result = await uploadFile(req.file.buffer)

   const post = await postModel.create({
    image : result.url,
    caption : req.body.caption
   })

   return resp.status(201).json({
    message: "post created successfully",
    post
   })

})

app.get("/post",async(req,resp)=>{
    const post = await postModel.find();

    return resp.status(200).json({
        message:"post fetch successfully",
        post
    })


})












module.exports = app;