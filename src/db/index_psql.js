const { Pool } = require('pg');

const pool = new Pool({
    user: 'opsbld_iri_d2',
    host: 'lnx1546.ch3.dev.i.com',
    database: 'db_warehouse_dev_01',
    password: 'Passw0rd',
    port: 5432,
    // Optional: set idle timeout and max connections
    idleTimeoutMillis: 30000,
    max: 10
});

module.exports = {
    pool
};