"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_typescript_1 = require("sequelize-typescript");
const words_1 = require("../Models/words");
const category_1 = require("../Models/category");
const nutrition_1 = require("../Models/nutrition");
const product_1 = require("../Models/product");
const connection = new sequelize_typescript_1.Sequelize({
    database: 'arih',
    dialect: 'postgres',
    username: 'arih_user',
    password: 'tasteArih77',
    host: 'localhost',
    port: 5432,
    models: [words_1.Words, category_1.Category, nutrition_1.Nutrition, product_1.Product]
});
function connectionDB() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield connection.authenticate(); // authenticate verifica la conexión
            console.log("Conexión exitosa a la base de datos arih de PostgreSQL.");
            yield connection.sync();
        }
        catch (e) {
            console.log("Error al conectar con la base de datos arih:", e);
        }
    });
}
exports.default = connectionDB;
//# sourceMappingURL=connection.js.map