"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const nutritionController_1 = require("../Controllers/nutritionController");
const nutritionRouter = (0, express_1.Router)();
nutritionRouter.get('/', nutritionController_1.getAllNutritions);
nutritionRouter.get('/:id', nutritionController_1.getNutritionById);
nutritionRouter.post('/', nutritionController_1.createNutrition);
nutritionRouter.patch('/:id', nutritionController_1.modifyNutrition);
nutritionRouter.get('/', nutritionController_1.deleteNutrtion);
exports.default = nutritionRouter;
//# sourceMappingURL=nutritionRoutes.js.map