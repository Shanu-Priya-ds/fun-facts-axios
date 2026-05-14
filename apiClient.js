const axios = require("axios");
const { application } = require("express");

const apiClient = axios.create({
    baseURL : "https://uselessfacts.jsph.pl/api/v2",
    header : {
        'content-type' : 'application/json'
    }
});

module.exports = apiClient ;