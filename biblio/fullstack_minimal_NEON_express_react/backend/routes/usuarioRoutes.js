const express = require('express');
const app = express();
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const authMiddleware = require('../middlewares/auth');

// Rota para registrar um novo usuário
router.get('/usuarios', usuarioController)
router.post('/register', usuarioController.registerUsuario);
router.post('/login', usuarioController.loginUsuario);
router.post('/criar_produto', authMiddleware, produtoController.criarProduto);

module.exports = router;    