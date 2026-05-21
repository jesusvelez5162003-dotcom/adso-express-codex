const express = require('express');
const adminController = require('../controllers/adminController');
const { authenticateAdmin } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/login', adminController.login);

router.get('/users', authenticateAdmin, adminController.listUsers);
router.get('/users/:id', authenticateAdmin, adminController.getUserById);
router.put('/users/:id', authenticateAdmin, adminController.updateUser);
router.delete('/users/:id', authenticateAdmin, adminController.deleteUser);
router.post('/users/:id/messages', authenticateAdmin, adminController.createMessageForUser);

router.post('/messages/bulk', authenticateAdmin, adminController.createBulkMessage);
router.get('/messages', authenticateAdmin, adminController.listMessages);

module.exports = router;
