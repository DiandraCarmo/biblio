const express = require('express');
const router = express.Router();
const livrosController = require('../controllers/livrosController');

router.get('/welcome', livrosController.welcomeFunction);
router.get('/livros', livrosController.getAllLivros);
router.get('/livro/:id', livrosController.getLivroById);
router.get('/livro/titulo/:titulo', livrosController.getLivroByTitulo);
router.post('/livro', livrosController.createLivro);
router.put('/livro/:id', livrosController.updateLivro);
router.delete('/livro/:id', livrosController.deleteLivro);

module.exports = router;