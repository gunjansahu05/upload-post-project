require("dotenv").config();
const app = require("./src/app.js");
const connecttodb = require("./src/db/db.js");

connecttodb();







app.listen(5000,(req,resp)=>{
    console.log("server is running on port 5000");
})
