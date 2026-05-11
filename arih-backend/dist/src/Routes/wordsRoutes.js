"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const wordsController_1 = require("../Controllers/wordsController");
const wordsRouter = (0, express_1.Router)();
wordsRouter.get('/', wordsController_1.getAllWords);
wordsRouter.get('/:id', wordsController_1.getWordsById);
wordsRouter.post('/', wordsController_1.createWords);
wordsRouter.patch('/:id', wordsController_1.modifyWords);
wordsRouter.get('/', wordsController_1.deleteWords);
exports.default = wordsRouter;
//# sourceMappingURL=wordsRoutes.js.map