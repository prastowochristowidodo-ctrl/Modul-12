const express = require('express');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

const AuthController = require('./controllers/auth.controller');
const AuthorController = require('./controllers/author.controller');
const BookController = require('./controllers/book.controller');
const RequestController = require('./controllers/request.controller');
const RequestService = require('./services/request.service');
const BookService = require('./services/book.service');
const AuthorService = require('./services/author.service');

const { isAuthenticated, authorizeRole } = require('./middlewares/auth.middleware');
const { validate } = require('./middlewares/validate.middleware');
const { registerSchema, loginSchema } = require('./schemas/auth.schema');
const { createAuthorSchema } = require('./schemas/author.schema');
const { createBookSchema, updateBookSchema } = require('./schemas/book.schema');
const { createRequestSchema, updateRequestSchema } = require('./schemas/request.schema');
const { errorHandler } = require('./middlewares/error.middleware');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'development-secret-change-this',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 }
}));

app.get('/', (req, res) => res.redirect(req.session.user ? '/dashboard' : '/login'));
app.get('/login', AuthController.renderLogin);
app.post('/login', validate(loginSchema), AuthController.login);
app.get('/register', AuthController.renderRegister);
app.post('/register', validate(registerSchema), AuthController.register);
app.post('/logout', isAuthenticated, AuthController.logout);

app.get('/dashboard', isAuthenticated, async (req, res, next) => {
  try {
    const books = await BookService.getAllBooks();
    const authors = await AuthorService.getAllAuthors();
    const requests = req.session.user.role === 'admin' ? await RequestService.getAllRequests() : [];
    res.render('dashboard', { user: req.session.user, books, authors, requests });
  } catch (error) { next(error); }
});

app.post('/books/add', isAuthenticated, authorizeRole('admin'), validate(createBookSchema), async (req, res, next) => {
  try {
    await BookService.createBook(req.body.title, req.body.author_id, req.body.published_year, req.body.stock);
    res.redirect('/dashboard');
  } catch (error) { next(error); }
});
app.post('/books/propose', isAuthenticated, authorizeRole('member'), validate(createRequestSchema), RequestController.submitProposal);
app.post('/requests/:id/status', isAuthenticated, authorizeRole('admin'), validate(updateRequestSchema), RequestController.updateStatus);

app.get('/api/v1/authors', isAuthenticated, AuthorController.getAll);
app.post('/api/v1/authors', isAuthenticated, authorizeRole('admin'), validate(createAuthorSchema), AuthorController.create);
app.delete('/api/v1/authors/:id', isAuthenticated, authorizeRole('admin'), AuthorController.remove);
app.get('/api/v1/books', isAuthenticated, BookController.getAll);
app.post('/api/v1/books', isAuthenticated, authorizeRole('admin'), validate(createBookSchema), BookController.create);
app.patch('/api/v1/books/:id', isAuthenticated, authorizeRole('admin'), validate(updateBookSchema), BookController.update);

app.use(errorHandler);
module.exports = app;