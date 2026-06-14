
const express = require('express')
const router = express.Router()

const chamadoController = require('../controllers/chamadoController')

router.get('/chamados', chamadoController.listar)
router.post('/chamados', chamadoController.criar)
router.put('/chamados/:id', chamadoController.atualizar)

module.exports = router