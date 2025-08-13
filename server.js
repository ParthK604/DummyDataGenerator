const express = require('express');
const path = require('path');
require('dotenv').config(); 
const { connectdb, savesurveydata } = require("./server.mongodb");
const port = process.env.PORT || 3000;
const app = express();

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


connectdb();

app.post('/submit', async (req, res) => {
   const data = req.body;
   const success = await savesurveydata(data);
   if (success) {
      res.send("data saved to mongodb");
   } else {
      res.status(500).send("Error saving data");
   }
});

let firn = "";
app.post("/recieve", (req, res) => {
    firn = req.body.message;   
    res.redirect("thankyou");
});

app.get("/thankyou", (req, res) => {
    res.render("thankyou", { name: firn });
});

app.listen(port, () => {
    console.log(` Server running on port ${port}`);
});
