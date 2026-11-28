module.exports = {
    errorHandler: (err, req, res, next) => {
        console.error('ERROR DETAIL:', err);

        err.statusCode = err.statusCode || 500;
        err.status = err.status || 'error';

        const message = err.message || 'Terjadi kesalahan yang tidak diketahui';

        if (req.accepts('html')) {
            return res.send(`
                <script>
                    alert(${JSON.stringify(message)});
                    window.history.back();
                </script>
            `);
        }

        res.status(err.statusCode).json({
            status: err.status,
            message
        });
    }
};