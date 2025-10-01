const express = require('express');
const route = express.Router(); 
const conexion = require('./models/db');
const controllerTask = require('./controllers/controllerTask');

route.get('/', (req, res) => {
  const sqlTasks = 'SELECT * FROM tasks ORDER BY creado_en DESC';
  const sqlCounts = 'SELECT estado, COUNT(*) AS total FROM tasks GROUP BY estado';

  conexion.query(sqlTasks, (err, tasks) => {
    if (err) return res.status(500).send('Error al obtener tareas');

    conexion.query(sqlCounts, (err2, countsResult) => {
      if (err2) return res.status(500).send('Error al contar tareas');

      // Transformar counts en un objeto fácil de usar
      const counts = { todo: 0, progress: 0, completed: 0, wontdo: 0 };
      countsResult.forEach(c => {
        counts[c.estado] = c.total;
      });

      res.render('board', { tasks, counts });
    });
  });
});

route.post('/tasks/:id/delete', controllerTask.deleteTask);
route.get('/tasks/:id/edit', controllerTask.showEditForm);
route.post('/tasks/:id/edit', controllerTask.editTask);
route.post('/createTasks', controllerTask.createTask);
module.exports = route;