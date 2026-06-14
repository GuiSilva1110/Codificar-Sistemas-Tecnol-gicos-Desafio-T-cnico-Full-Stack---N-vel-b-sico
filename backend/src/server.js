const express = require('express')
const cors = require('cors')
const routes = require('./routes')
const cors = require("cors");
app.use(cors());

const app = express()
app.use(cors())
app.use(express.json())

app.use(routes)

app.listen(3001, () => console.log('Servidor rodando na porta 3001'))