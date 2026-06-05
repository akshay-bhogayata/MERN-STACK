const express = require('express');
const app = express();
const port = 3000;

var mongoose = require('mongoose');

//MongoDB connection start
const dbURI = 'mongodb://akshaybhogayata99:ab10%40ro45%23@ac-jgz3yqg-shard-00-00.znc68kz.mongodb.net:27017,ac-jgz3yqg-shard-00-01.znc68kz.mongodb.net:27017,ac-jgz3yqg-shard-00-02.znc68kz.mongodb.net:27017/?ssl=true&authSource=admin&retryWrites=true&w=majority';

mongoose.connect(dbURI)
  .then(() => console.log("MongoDB connected..."))
  .catch(err => {
    console.error("MongoDB connection error:", err);
  });

var ProductModel = require('./models/product');

app.use(express.static('public'))
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get(['/saveData', '/savedata'], (req, res) => {
  var userdata = {
    pname: "iphone",
    pprice: 50000,
    pdetails: "This is a smartphone"
  }
  var mydata = new ProductModel(userdata)
  mydata.save()
    .then(() => {
      res.send('Data saved successfully!');
    })
    .catch(err => {
      console.error("Error saving data:", err);
      res.status(500).send('Error saving data to database');
    });
});

app.get(['/getData', '/getdata'], (req, res) => {
  ProductModel.find()
    .then((data) => {
      res.send(data)
    })
    .catch(err => {
      console.error("Error fetching data:", err);
      res.status(500).send('Error fetching data from database');
    });
});

app.get('/home', (req, res) => {
  res.sendFile(__dirname + '/home.html');
});

app.get('/about', (req, res) => {
  res.sendFile(__dirname + '/about.html');
});

app.get('/contact', (req, res) => {
  res.sendFile(__dirname + '/contact.html');
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});