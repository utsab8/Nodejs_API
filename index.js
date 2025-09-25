const express = require('express');
const app = express();
const config = require("./src/configs/config");
const db =  require("./src/configs/db");
db.connect();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const port = config.PORT;
 app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
; });