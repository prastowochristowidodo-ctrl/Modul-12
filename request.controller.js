
const RequestService = require('../services/request.service');

class RequestController {
    async submitProposal(req, res, next) {
        try {
            const { title, author_name, reason } = req.body;
            const userId = req.session.user.id;

            await RequestService.createRequest(
                userId,
                title,
                author_name,
                reason
            );

            res.redirect('/dashboard');
        } catch (error) {
            next(error);
        }
    }

    async updateStatus(req, res, next) {
        try {
            const { status } = req.body;
            const { id } = req.params;

            await RequestService.updateRequestStatus(id, status);

            res.redirect('/dashboard');
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new RequestController();
