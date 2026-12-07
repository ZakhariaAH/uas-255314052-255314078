const pool = require('../config/db');
const bcrypt = require('bcrypt');

class AuthService {
  async register(username, email, password) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = 'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)';
    const [result] = await pool.execute(sql, [username, email, hashedPassword, 'member']);
    //role defaultnya adalah 'member', jika ingin membuat user dengan role 'pm' bisa menambahkan parameter role di method register
    return result.insertId;
  }

  async findUserByEmail(email) {
    const sql = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await pool.execute(sql, [email]);
    return rows[0];
  }
}
module.exports = new AuthService();