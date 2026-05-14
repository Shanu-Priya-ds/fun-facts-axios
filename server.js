const express = require("express");
const app = express();

require("dotenv").config();
const PORT = process.env.PORT;


app.get("/test", ()=>{
    console.log("Test");
})

app.listen(PORT,()=>{
    console.log(`Application started on the port ${PORT}`);
})