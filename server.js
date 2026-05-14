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
        const response = await apiClient.get("/facts/randm");
        res.json(response.data);
        
    } catch (error) {
        console.error(`Error fetching facts: ${error.code} : ${error.message}`);
        res.status(500).json({
            "error":"Failed to fetch fun facts"
        });
    }
})

app.listen(PORT, () => {
    console.log(`Application started on the port ${PORT}`);
})