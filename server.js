const express = require("express");

const app = express();

app.use(express.json());

app.use("/notifications", require("./routes/notifications"));

const PORT = 5001;

app.listen(PORT, () => {
    console.log(`Notification Server running on port ${PORT}`);
});