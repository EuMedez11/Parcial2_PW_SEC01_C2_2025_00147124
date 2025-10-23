const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'accounts.json');

function readAccounts() {
    const raw = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(raw);
}

exports.getAllAccounts = (req, res) => {
    try {
        const accounts = readAccounts();
        const query = req.query.queryParam;

        if (!query) {
            return res.json({
                count: accounts.length,
                data: accounts
            });
        }
        const qLower = String(query).toLowerCase();

        const byId = accounts.find(a => String(a.id) === qLower || String(a.id) === query);

        if (byId) {
            return res.json({
                finded: true,
                account: byId
            });
        }

        const byName = accounts.filter(a => a.name.toLowerCase().includes(qLower));
        if (byName.length === 1) {
            return res.json({ finded: true, account: byName[0] });
        } else if (byName.length > 1) {
            return res.json({ finded: true, data: byName });
        }

        const byGender = accounts.filter(a => String(a.gender).toLowerCase() === qLower);
        if (byGender.length === 1) {
            return res.json({ finded: true, account: byGender[0] });
        } else if (byGender.length > 1) {
            return res.json({ finded: true, data: byGender });
        }

        return res.json({ finded: false, account: null });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error leyendo cuentas' });
    }
};

exports.getAccountById = (req, res) => {
    try {
        const accounts = readAccounts();
        const id = req.params.id;
        const account = accounts.find(a => String(a.id) === String(id));

        if (account) {
            return res.json({ finded: true, account });
        } else {
            return res.json({ finded: false, account: null });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error leyendo cuentas' });
    }
};

exports.getAccountsBalance = (req, res) => {
    try {
        const accounts = readAccounts();
        const activeAccounts = accounts.filter(a => a.isActive === true);

        if (activeAccounts.length === 0) {
            return res.json({ status: false, accountBalance: 0 });
        }
        const total = activeAccounts.reduce((acc, a) => {
            const cleaned = String(a.balance).replace(/[^0-9.-]+/g, '');
            const v = parseFloat(cleaned) || 0;
            return acc + v;
        }, 0);

        return res.json({ status: true, accountBalance: total });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error calculando balance' });
    }
};
