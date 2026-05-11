"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteWords = exports.modifyWords = exports.getWordsById = exports.getAllWords = exports.createWords = void 0;
const words_1 = require("../Models/words");
// Create new words
const createWords = (req, res) => {
    //Validate request
    if (!req.body) {
        return res.status(400).json({
            status: "error",
            message: "Content can not be empty",
            payload: null,
        });
    }
    const words = Object.assign({}, req.body);
    words_1.Words.create(words)
        .then((data) => {
        res.status(200).json({
            status: "Success",
            message: "Words successfully created",
            payload: data,
        });
    })
        .catch((err) => {
        res.status(500).json({
            status: "error",
            message: "Something happened while creating a wprds. " + err.message,
            payload: null,
        });
    });
};
exports.createWords = createWords;
// Retrieve all words from the database
const getAllWords = (req, res) => {
    words_1.Words.findAll()
        .then((data) => {
        return res.status(200).json({
            status: "success",
            message: "Words successfully retrieved",
            payload: data,
        });
    })
        .catch((err) => {
        return res.status(500).json({
            status: "Error",
            message: "Something happened while retrieving all words. " + err.message,
            payload: null,
        });
    });
};
exports.getAllWords = getAllWords;
//Find a single Words with an id
const getWordsById = (req, res) => {
    words_1.Words.findByPk(Number(req.params.id))
        .then((data) => {
        return res.status(200).json({
            status: "Success",
            message: "Words successfully retrieved",
            payload: data,
        });
    })
        .catch((err) => {
        return res.status(500).json({
            status: "Error",
            message: "Something happened while retrieving words. " + err.message,
            payload: null,
        });
    });
};
exports.getWordsById = getWordsById;
//Update Words by the id in the request
const modifyWords = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    //Validate req
    if (!req.body) {
        return res.status(400).json({
            status: "error",
            message: "Content can not be empty.",
            payload: null,
        });
    }
    //save words
    words_1.Words.update(Object.assign({}, req.body), { where: { id: req.params.id } })
        .then((isUpdated) => {
        if (isUpdated) {
            return res.status(200).json({
                status: "success",
                message: "Words successfully updated",
                payload: Object.assign({}, req.body),
            });
        }
        else {
            return res.status(500).json({
                status: "Error",
                message: "Something happened while updating the words.",
                payload: null,
            });
        }
    })
        .catch((err) => {
        res.status(500).json({
            status: "Error",
            message: "Something happened while updating a words. " + err.message,
            payload: null,
        });
    });
});
exports.modifyWords = modifyWords;
//Delete a Words with the specific id in the request
const deleteWords = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    try {
        yield words_1.Words.destroy({ where: { id: Number(id) } });
        res.status(200).json({ message: "Words deleted" });
    }
    catch (error) {
        res.status(500).json({
            message: "Error deleting words",
            error,
        });
    }
});
exports.deleteWords = deleteWords;
//# sourceMappingURL=wordsController.js.map