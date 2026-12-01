const express = require('express');
const prisma = require('../config/db');

async function welcomeFunction(req, res) {
    return res.status(200).json({ message: 'Welcome to the Livros API!' });
}

async function getAllLivros(req, res) {
    try {
        const livros = await prisma.livro.findMany();
        return res.status(200).json(livros);
    } catch (error) {
        console.error('Error fetching livros:', error);
        return res.status(500).json({ error: 'An error occurred while fetching livros.' });
    }
}

async function getLivroById(req, res) {
    const { id } = req.params;
    try {
        const livro = await prisma.livro.findUnique({
            where: { id: parseInt(id) },
        });
        if (!livro) {
            return res.status(404).json({ error: 'Livro not found.' });
        }
        return res.status(200).json(livro);
    } catch (error) {
        console.error(`Error fetching livro with id ${id}:`, error);
        return res.status(500).json({ error: 'An error occurred while fetching the livro.' });
    }
}


async function getLivroByTitulo(req, res) {
    const { titulo } = req.params;
    try {
        const musica = await prisma.livro.findUnique({
            where: { titulo: titulo },
        });
        if (!musica) {
            return res.status(404).json({ error: 'Musica not found.' });
        }
        return res.status(200).json(musica);
    } catch (error) {
        console.error(`Error fetching musica with titulo ${titulo}:`, error);
        return res.status(500).json({ error: 'An error occurred while fetching the musica.' });
    }
}

async function createLivro(req, res) {
    const { titulo, artista, album, genero, lancamento } = req.body;
    try {
        const newMusica = await prisma.musica.create({
            data: {
                titulo,
                artista,
                album,
                genero,
                lancamento: lancamento ? new Date(lancamento) : null,
            },
        });
        return res.status(201).json(newMusica);
    } catch (error) {
        console.error('Error creating musica:', error);
        return res.status(500).json({ error: 'An error occurred while creating the musica.' });
    }
}

async function updateLivro(req, res) {
    const { id } = req.params;
    const { titulo, artista, album, genero, lancamento } = req.body;
    try {
        const updatedMusica = await prisma.musica.update({
            where: { id: parseInt(id) },
            data: {
                titulo,
                artista,
                album,
                genero,
                lancamento: lancamento ? new Date(lancamento) : null,
            },
        });
        return res.status(200).json(updatedMusica);
    } catch (error) {
        console.error(`Error updating livro with id ${id}:`, error);
        return res.status(500).json({ error: 'An error occurred while updating the musica.' });
    }
}

async function deleteLivro(req, res) {
    const { id } = req.params;
    try {
        await prisma.livro.delete({
            where: { id: parseInt(id) },
        });
        return res.status(204).send();
    } catch (error) {
        console.error(`Error deleting livro with id ${id}:`, error);
        return res.status(500).json({ error: 'An error occurred while deleting the livro.' });
    }
}




module.exports = {
    welcomeFunction,
    getAllLivros,
    getLivroById,
    getLivroByTitulo,
    createLivro,
    updateLivro,
    deleteLivro
};