const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const morgan = require('morgan')
const cors = require('cors')

const productCTRL = require('./controllers/products_controller')

const app = express()

mongoose.connect(process.env.MONGODB_URI)

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})

// this line allows our React Front End permission to connect to our backend
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())
app.use(morgan('dev'))

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Product Management API' })
})

const port = process.env.PORT || 3000



app.post(('/products'), productCTRL.create)
app.get(('/products'), productCTRL.index)
app.get(('/products/:id'), productCTRL.show)
app.put(('/products/:id'), productCTRL.update)
app.delete(('/products/:id'), productCTRL.deleteProduct)






app.listen(port, () => {
  console.log(`The express app is running on port ${port}`)
})
