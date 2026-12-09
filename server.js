// server.js
const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')
const morgan = require('morgan')
const methodOverride = require('method-override')
const app = express()
const Fruit = require('./models/fruit.js')

// mongoose/mongodb connection
mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})

mongoose.connect(process.env.MONGODB_URI).catch((error) => {
  console.log('MongoDB connection error:', error.message)
})

app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }))
app.use(methodOverride('_method'))
app.use(express.static('public'))

app.get('/', (req, res) => {
  res.render('home.ejs')
})

app.get('/fruits/new', (req, res) => {
  res.render('fruits/new.ejs')
})

app.get('/fruits/:fruitId/edit', async (req, res) => {
  const foundFruit = await Fruit.findById(req.params.fruitId)
  res.render('fruits/edit.ejs', { fruit: foundFruit })
})

app.get('/fruits/:fruitId', async (req, res) => {
  const foundFruit = await Fruit.findById(req.params.fruitId)
  console.log(foundFruit)
  res.render('fruits/show.ejs', { fruit: foundFruit })
})

app.get('/fruits', async (req, res) => {
  const allFruits = await Fruit.find({})
  console.log(allFruits)
  res.render('fruits/index.ejs', { fruits: allFruits })
})

app.post('/fruits', async (req, res) => {
  if (req.body.isReadyToEat === 'on') {
    req.body.isReadyToEat = true
  } else {
    req.body.isReadyToEat = false
  }

  const createdFruit = await Fruit.create(req.body)
  console.log(createdFruit)
  res.redirect('/fruits')
})

app.use(express.urlencoded({ extended: false }))

app.post('/fruits/:fruitId/edit', (req, res) => {
  console.log(req.body)
  res.type('text/plain').send(`Edited fruit: ${req.params.fruitId}`)
})

app.delete('/fruits/:fruitId', async (req, res) => {
  await Fruit.findByIdAndDelete(req.params.fruitId)
  res.redirect('/fruits')
})

app.listen(3000, () => {
  console.log('Listening on port 3000')
})
