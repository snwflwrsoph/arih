import { Router } from 'express';
import { createWords,
    deleteWords,
    getAllWords,
    getWordsById,
    modifyWords} from '../Controllers/wordsController';

const wordsRouter:Router = Router();

wordsRouter.get('/', getAllWords);
wordsRouter.get('/:id', getWordsById);
wordsRouter.post('/', createWords);
wordsRouter.patch('/:id', modifyWords);
wordsRouter.get('/', deleteWords);

export default wordsRouter;

 

