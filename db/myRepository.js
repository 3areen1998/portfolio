const sql = require("mssql");
const config = {
    user: 'sa',
    password: 'Areen@123',
    server: 'localhost',
    database: 'usersDB',
    options: { encrypt: true, trustServerCertificate: true }
}

const { connectDB } = require('./db');

async function getUserByUsername(username) {
    let pool = await connectDB();
    let result = await pool.request()
        .input('username', sql.NVarChar, username)
        .execute('getUserByUsername');

    return result.recordset[0];
}

async function addUser(username, hashedPassword) {
    let pool = await connectDB();
    await pool.request()
        .input('username', sql.NVarChar, username)
        .input('password', sql.NVarChar, hashedPassword)
        .execute('addUser');
}

module.exports = { getUserByUsername, addUser };
