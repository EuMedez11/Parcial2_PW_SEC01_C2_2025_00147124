const express = require('express');
const router = express.Router();
const cuentasController = require('../controllers/cuentascontroller');

//lista todas las cuentas
router.get('/cuentas', cuentasController.getAllAccounts);

//obtiene una cuenta por id
router.get('/cuenta/:id', cuentasController.getAccountById);

//suma de balances de cuentas activas
router.get('/cuentasBalance', cuentasController.getAccountsBalance);

module.exports = router;