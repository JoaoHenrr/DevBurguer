require('dotenv').config();

module.exports = {
    dialect: 'postgres',
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false,
        },
    },
    define: {
        timestamps: true,
        underscored: true,
        underscoredAll: true,
    },
};


// Usuarios -> Nome, email, telefone, Data de criação, data de atualização. -> timestamps
// nome, email, telefone, data_criação, DataCriação -> Utilizando underscored e underscoredAll