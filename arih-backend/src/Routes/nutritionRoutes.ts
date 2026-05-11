import { Router } from 'express';
import { createNutrition,
    deleteNutrtion,
    getAllNutritions,
    getNutritionById,
    modifyNutrition } from '../Controllers/nutritionController';

const nutritionRouter:Router = Router();

nutritionRouter.get('/', getAllNutritions);
nutritionRouter.get('/:id', getNutritionById);
nutritionRouter.post('/', createNutrition);
nutritionRouter.patch('/:id', modifyNutrition);
nutritionRouter.get('/', deleteNutrtion);

export default nutritionRouter;