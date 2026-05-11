"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const wordsRoutes_1 = __importDefault(require("./wordsRoutes"));
const categoryRoutes_1 = __importDefault(require("./categoryRoutes"));
const nutritionRoutes_1 = __importDefault(require("./nutritionRoutes"));
const productRoutes_1 = __importDefault(require("./productRoutes"));
const apiRouter = (0, express_1.Router)();
apiRouter.use('/words', wordsRoutes_1.default);
apiRouter.use('/categories', categoryRoutes_1.default);
apiRouter.use('/nutrition', nutritionRoutes_1.default);
apiRouter.use('/products', productRoutes_1.default);
apiRouter.get('/', (req, res) => {
    res.send('Hello ARIH!!');
});
exports.default = apiRouter;
//# sourceMappingURL=index.js.map