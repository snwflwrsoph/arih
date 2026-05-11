import { Router } from 'express';
import { createProduct,
    deleteProduct,
    getAllProducts,
    getProductsById,
    modifyProduct
 } from '../Controllers/productController';

const productRouter:Router = Router();

productRouter.get('/', getAllProducts);
productRouter.get('/:id', getProductsById);
productRouter.post('/', createProduct);
productRouter.patch('/:id', modifyProduct);
productRouter.get('/', deleteProduct);

export default productRouter;