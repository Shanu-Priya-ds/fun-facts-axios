const express = require("express");
const app = express();
const apiClient = require("./apiClient");

require("dotenv").config();
const PORT = process.env.PORT;


app.get("/test", () => {
    console.log("Test");
})


app.get("/api/fun-fact", async (req,res) => {
    try {

       const value = req.query.language;
       const response = await apiClient.get(`/facts/random?language=${value}`);
       const modifiedResponse = {
            "fact" : response.data.text
        }
        res.json(modifiedResponse);
        
    } catch (error) {
        console.error(`Error fetching facts: ${error.code} : ${error.message}`);
        res.status(500).json({
            "error":"Could not fetch fun fact"
        });
    }
})

app.listen(PORT, () => {
    console.log(`Application started on the port ${PORT}`);
})