"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const productController_1 = require("../Controllers/productController");
const productRouter = (0, express_1.Router)();
productRouter.get('/', productController_1.getAllProducts);
productRouter.get('/:id', productController_1.getProductsById);
productRouter.post('/', productController_1.createProduct);
productRouter.patch('/:id', productController_1.modifyProduct);
productRouter.get('/', productController_1.deleteProduct);
exports.default = productRouter;
//# sourceMappingURL=productRoutes.js.map