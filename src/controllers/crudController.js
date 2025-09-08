class CrudController {
    constructor(itemModel) {
        this.itemModel = itemModel;
    }

    async createItem(req, res) {
        try {
            const newItem = await this.itemModel.create(req.body);
            res.status(201).json(newItem);
        } catch (error) {
            res.status(500).json({ error: 'Failed to create item' });
        }
    }

    async getItems(req, res) {
        try {
            const items = await this.itemModel.findAll();
            res.status(200).json(items);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve items' });
        }
    }

    async updateItem(req, res) {
        try {
            const updatedItem = await this.itemModel.update(req.params.id, req.body);
            if (updatedItem) {
                res.status(200).json(updatedItem);
            } else {
                res.status(404).json({ error: 'Item not found' });
            }
        } catch (error) {
            res.status(500).json({ error: 'Failed to update item' });
        }
    }

    async deleteItem(req, res) {
        try {
            const deleted = await this.itemModel.delete(req.params.id);
            if (deleted) {
                res.status(204).send();
            } else {
                res.status(404).json({ error: 'Item not found' });
            }
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete item' });
        }
    }
}

module.exports = CrudController;