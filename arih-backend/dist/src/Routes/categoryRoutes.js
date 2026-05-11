"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const categoryController_1 = require("../Controllers/categoryController");
const categoryRouter = (0, express_1.Router)();
categoryRouter.get('/', categoryController_1.getAllCategories);
categoryRouter.get('/:id', categoryController_1.getCategoryById);
categoryRouter.post('/', categoryController_1.createCategory);
categoryRouter.patch('/:id', categoryController_1.modifyCategory);
categoryRouter.get('/', categoryController_1.deleteCategory);
exports.default = categoryRouter;
//# sourceMappingURL=categoryRoutes.js.map