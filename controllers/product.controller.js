const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    res.json(results);
  });
};

exports.getById = (req, res) => {
  db.query(
    'SELECT * FROM products WHERE id = ?',
    [req.params.id],
    (err, results) => {
      res.json(results[0]);
    }
  );
};

exports.create = (req, res) => {
  const { name, description, price } = req.body;

  const sql = `
    INSERT INTO products (user_id, name, description, price)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [req.user.id, name, description, price],
    () => {
      res.json({ message: 'Product created' });
    }
  );
};

exports.update = (req, res) => {
  const { name, description, price } = req.body;

  db.query(
    `UPDATE products SET name=?, description=?, price=? WHERE id=?`,
    [name, description, price, req.params.id],
    () => {
      res.json({ message: 'Product updated' });
    }
  );
};

exports.delete = (req, res) => {
  db.query(
    'DELETE FROM products WHERE id = ?',
    [req.params.id],
    () => {
      res.json({ message: 'Product deleted' });
    }
  );
};
