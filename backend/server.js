const express = require('express')
const app = express()
const dotenv = require('dotenv')
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser')
const cors = require('cors')

dotenv.config()

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passop';
const port = 3000
app.use(bodyParser.json())
app.use(cors())

client.connect();

// Get all the passwords
app.get('/',async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.find({}).toArray();
  res.json(findResult)
})

// save a the passwords
app.post('/',async (req, res) => {
  const passwords = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.insertOne(passwords);
  res.send({sucess: true, result: findResult})
})

//Delete a password
app.delete('/',async (req, res) => {
  const passwords = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.deleteOne(passwords);
  res.send({sucess: true, result: findResult})
})

app.listen(port, () => {
  console.log(`Example app listening on http://localhost:${port}`)
})