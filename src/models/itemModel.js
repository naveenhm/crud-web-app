const { db } = require('../db/index');

module.exports = {
    findAll() {
        return new Promise((resolve, reject) => {
            db.all('SELECT * FROM items ORDER BY "order" ASC', [], (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    },
    create(data) {
        return new Promise((resolve, reject) => {
            db.get('SELECT MAX("order") as max_order FROM items', [], (err, row) => {
                const nextOrder = (row?.max_order || 0) + 1;
                db.run(
                    `INSERT INTO items (name, description, completed, created_date, updated_date, "order")
                     VALUES (?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, ?)`,
                    [data.name, data.description || '', data.completed || 0, nextOrder],
                    function (err) {
                        if (err) reject(err);
                        else db.get('SELECT * FROM items WHERE id = ?', [this.lastID], (err, item) => {
                            if (err) reject(err);
                            else resolve(item);
                        });
                    }
                );
            });
        });
    },
    update(id, data) {
        return new Promise((resolve, reject) => {
            db.run(
                `UPDATE items SET name=?, description=?, completed=?, updated_date=CURRENT_TIMESTAMP, "order"=?
                 WHERE id=?`,
                [data.name, data.description || '', data.completed || 0, data.order, id],
                function (err) {
                    if (err) reject(err);
                    else db.get('SELECT * FROM items WHERE id = ?', [id], (err, item) => {
                        if (err) reject(err);
                        else resolve(item);
                    });
                }
            );
        });
    },
    updateOrder(items) {
        return Promise.all(items.map(item =>
            new Promise((resolve, reject) => {
                db.run('UPDATE items SET "order"=? WHERE id=?', [item.order, item.id], function (err) {
                    if (err) reject(err);
                    else resolve();
                });
            })
        ));
    },
    delete(id) {
        return new Promise((resolve, reject) => {
            db.run('DELETE FROM items WHERE id=?', [id], function (err) {
                if (err) reject(err);
                else resolve(this.changes > 0);
            });
        });
    }
};