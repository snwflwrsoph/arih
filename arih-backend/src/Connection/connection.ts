import { Sequelize } from "sequelize-typescript";
import { Words } from "../Models/words";
import { Category } from "../Models/category";
import { Nutrition } from "../Models/nutrition";
import { Product } from "../Models/product";

const connection = new Sequelize({
    database: 'arih',
    dialect: 'postgres',
    username: 'arih_user',
    password: 'tasteArih77',
    host: 'localhost',
    port: 5432,
    models: [Words, Category, Nutrition, Product]
});

async function connectionDB() {
  try {
    await connection.authenticate(); // authenticate verifica la conexión
    console.log("Conexión exitosa a la base de datos arih de PostgreSQL.");
    await connection.sync();
  } catch (e) {
    console.log("Error al conectar con la base de datos arih:", e);
  }
}

export default connectionDB;