const BookService = require('../services/book.service');
const AppError = require('../utils/app-error.util');

class BookController {
  async getAll(req, res, next) {
    try { res.json({ status: 'success', results: (await BookService.getAllBooks()).length, data: await BookService.getAllBooks() }); }
    catch (error) { next(error); }
  }

  async create(req, res, next) {
    try {
      const { title, author_id, published_year, stock } = req.body;
      const id = await BookService.createBook(title, author_id, published_year, stock);
      res.status(201).json({ status: 'success', message: 'Buku berhasil ditambahkan', data: { id } });
    } catch (error) {
      if (error.code === 'ER_NO_REFERENCED_ROW_2') return next(new AppError('ID penulis tidak ditemukan', 400));
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const updated = await BookService.updateBookTitle(Number(req.params.id), req.body.title);
      if (!updated) throw new AppError('Buku tidak ditemukan atau tidak ada perubahan', 404);
      res.json({ status: 'success', message: 'Judul buku berhasil diperbarui' });
    } catch (error) { next(error); }
  }
}

module.exports = new BookController();