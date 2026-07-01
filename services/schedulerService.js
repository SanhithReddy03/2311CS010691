const axios = require("axios");
const { getToken } = require("../utils/auth");

const BASE_URL = "http://4.224.186.213/evaluation-service";

async function getDepots() {
    const token = await getToken();

    const response = await axios.get(`${BASE_URL}/depots`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}

async function getVehicles() {
    const token = await getToken();

    const response = await axios.get(`${BASE_URL}/vehicles`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}

module.exports = {
    getDepots,
    getVehicles
};