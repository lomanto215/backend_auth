import pool from '../config/db.js';

const findEmail = (email) => {
    return new Promise((resolve, reject) =>
        pool.query(`SELECT * FROM users WHERE email=$1`, [email], (error, result) => {
            if (!error) {
                resolve(result);
            } else {
                reject(error);
            }
        })
    );
};

const create = (data) => {
    const { id, email, passwordHash, username, role } = data;
    return new Promise((resolve, reject) =>
        pool.query(`INSERT INTO users(id, username, email, password, role) VALUES($1, $2, $3, $4, $5)`, [id, username, email, passwordHash, role], (error, result) => {
            if (!error) {
                resolve(result);
            } else {
                reject(error);
            }
        })
    );
};

const findById = (id) => {
    return new Promise((resolve, reject) =>
        pool.query(`SELECT id, username, email, role, avatar_url FROM users WHERE id=$1`, [id], (error, result) => {
            if (!error) {
                resolve(result);
            } else {
                reject(error);
            }
        })
    );
};

const updateUser = (id, data) => {
    const { username, email, role, avatar_url } = data;
    return new Promise((resolve, reject) =>
        pool.query(`UPDATE users SET username=$1, email=$2, role=$3, avatar_url=$4 WHERE id=$5`, [username, email, role, avatar_url, id], (error, result) => {
            if (!error) {
                resolve(result);
            } else {
                reject(error);
            }
        })
    );
};

const deleteUser = (id) => {
    return new Promise((resolve, reject) =>
        pool.query(`DELETE FROM users WHERE id=$1`, [id], (error, result) => {
            if (!error) {
                resolve(result);
            } else {
                reject(error);
            }
        })
    );
};

export { findEmail, create, findById, updateUser, deleteUser };
