const express = require('express');
const app = express();
const port = 3130;

app.use(express.json());
const cuentasRouter = require('./routes/cuentas');
app.use('/', cuentasRouter);
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});