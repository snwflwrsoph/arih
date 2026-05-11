import { Router } from 'express';
import { createCategory,
    deleteCategory,
    getAllCategories,
    getCategoryById,
    modifyCategory } from '../Controllers/categoryController';

const categoryRouter:Router = Router();

categoryRouter.get('/', getAllCategories);
categoryRouter.get('/:id', getCategoryById);
categoryRouter.post('/', createCategory);
categoryRouter.patch('/:id', modifyCategory);
categoryRouter.get('/', deleteCategory);

export default categoryRouter;