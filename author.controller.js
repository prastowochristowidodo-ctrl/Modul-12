const AuthorService = require('../services/author.service');
const AppError = require('../utils/app-error.util');

class AuthorController {
  async getAll(req, res, next) {
    try { res.json({ status: 'success', data: await AuthorService.getAllAuthors() }); }
    catch (error) { next(error); }
  }

  async create(req, res, next) {
    try {
      const id = await AuthorService.createAuthor(req.body.name, req.body.email);
      res.status(201).json({ status: 'success', message: 'Penulis berhasil ditambahkan', data: { id } });
    } catch (error) { next(error); }
  }

  async remove(req, res, next) {
    try {
      const deleted = await AuthorService.deleteAuthor(Number(req.params.id));
      if (!deleted) throw new AppError('Penulis tidak ditemukan', 404);
      res.json({ status: 'success', message: 'Penulis berhasil dihapus. Buku terkait mengikuti aturan ON DELETE CASCADE.' });
    } catch (error) { next(error); }
  }
}

module.exports = new AuthorController();