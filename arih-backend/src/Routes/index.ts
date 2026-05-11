import { Router, Request, Response } from 'express';
import wordsRouter from './wordsRoutes';
import categoryRouter from './categoryRoutes';
import nutritionRouter from './nutritionRoutes';
import productRouter from './productRoutes';

const apiRouter:Router = Router();

apiRouter.use('/words', wordsRouter);
apiRouter.use('/categories', categoryRouter);
apiRouter.use('/nutrition', nutritionRouter);
apiRouter.use('/products', productRouter);

apiRouter.get('/', (req:Request, res:Response) => {
    res.send('Hello ARIH!!')
})

export default apiRouter;