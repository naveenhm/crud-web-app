const express = require('express');
const router = express.Router();
const ItemModel = require('../models/itemModel');
const CrudController = require('../controllers/crudController');
const crudController = new CrudController(ItemModel);

// GET /api/items
router.get('/items', (req, res) => crudController.getItems(req, res));

// POST /api/items
router.post('/items', (req, res) => crudController.createItem(req, res));

// PUT /api/items/:id
router.put('/items/:id', (req, res) => crudController.updateItem(req, res));

// DELETE /api/items/:id
router.delete('/items/:id', (req, res) => crudController.deleteItem(req, res));

router.put('/items/order', async (req, res) => {
    try {
        console.log('Request body:', req.body); // Add this for debugging
        await ItemModel.updateOrder(req.body.items);
        res.status(200).json({ success: true });
    } catch (error) {
        console.error(error); // Add this for debugging
        res.status(500).json({ error: 'Failed to update order' });
    }
});

module.exports = router;