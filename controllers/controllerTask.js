const conexion = require("../models/db");

exports.createTask = (req, res) => {
  const { nombre, descripcion, estado } = req.body;
  const sql = 'INSERT INTO tasks (nombre, descripcion, estado) VALUES (?, ?, ?)';
  conexion.query(sql, [nombre, descripcion, estado], (err, result) => {
    if (err) {
      console.error(' Error al insertar tarea:', err);
      return res.status(500).send('Error al crear tarea');
    }

    console.log('Tarea creada con ID:', result.insertId);
    // Redirige para refrescar listado y contadores
    console.log('datos guardados: ', { nombre, descripcion, estado });
    res.redirect('/');
  });
};

// Mostrar formulario de edición
exports.showEditForm = (req, res) => {
  const { id } = req.params;
  conexion.query('SELECT * FROM tasks WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).send('Error en la BD');
    if (result.length === 0) return res.status(404).send('Tarea no encontrada');
    res.render('editTask', { task: result[0] });
  });
};

// Guardar cambios
exports.editTask = (req, res) => {
  const { id } = req.params;
  const { nombre, descripcion, estado } = req.body;

  const sql = 'UPDATE tasks SET nombre = ?, descripcion = ?, estado = ? WHERE id = ?';
  conexion.query(sql, [nombre, descripcion, estado, id], (err) => {
    if (err) return res.status(500).send('Error al actualizar');
    res.redirect('/');
  });
};

// Eliminar tarea
exports.deleteTask = (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM tasks WHERE id = ?';
  conexion.query(sql, [id], (err) => {
    if (err) {
      console.error(' Error al eliminar tarea:', err);
      return res.status(500).send('Error al eliminar tarea');
    }

    console.log(` Tarea eliminada con ID: ${id}`);
    res.redirect('/');
  });
};
