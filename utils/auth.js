const axios = require("axios");

const AUTH_URL = "http://4.224.186.213/evaluation-service/auth";

let accessToken = null;

async function getToken() {
    if (accessToken) {
        return accessToken;
    }

    try {
        const response = await axios.post(AUTH_URL, {
            
    "email": "sanhithreddy0303@gmail.com",
    "name": "y sanhith reddy",
    "rollNo": "2311CS010691",
    "accessCode": "xpQddd",
    "clientID": "32d40531-9231-45a5-a35a-bf654228e865",
    "clientSecret": "vPdesCZuQXMsqgHg"



        });

        accessToken = response.data.access_token;

        return accessToken;

    } catch (error) {
        console.error("Authentication Failed");

        throw error;
    }
}

module.exports = { getToken };