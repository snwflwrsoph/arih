"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Routes_1 = __importDefault(require("./src/Routes"));
const connection_1 = __importDefault(require("./src/Connection/connection"));
const morgan = require('morgan');
const app = (0, express_1.default)();
const port = 3777;
app.use(morgan('dev'));
app.use(express_1.default.json());
app.use(Routes_1.default);
(0, connection_1.default)();
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
//# sourceMappingURL=index.js.map