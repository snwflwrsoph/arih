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
exports.deleteNutrtion = exports.modifyNutrition = exports.getNutritionById = exports.getAllNutritions = exports.createNutrition = void 0;
const nutrition_1 = require("../Models/nutrition");
// Create nutrition
const createNutrition = (req, res) => {
    //Validate request
    if (!req.body) {
        return res.status(400).json({
            status: "error",
            message: "Content can not be empty",
            payload: null,
        });
    }
    const nutrition = Object.assign({}, req.body);
    nutrition_1.Nutrition.create(nutrition)
        .then((data) => {
        res.status(200).json({
            status: "Success",
            message: "Nutrition successfully created",
            payload: data,
        });
    })
        .catch((err) => {
        res.status(500).json({
            status: "error",
            message: "Something happened while creating a nutrition. " + err.message,
            payload: null,
        });
    });
};
exports.createNutrition = createNutrition;
// Retrieve all nutritions from the database
const getAllNutritions = (req, res) => {
    nutrition_1.Nutrition.findAll()
        .then((data) => {
        return res.status(200).json({
            status: "success",
            message: "Nutritions successfully retrieved",
            payload: data,
        });
    })
        .catch((err) => {
        return res.status(500).json({
            status: "Error",
            message: "Something happened while retrieving all nutritions. " + err.message,
            payload: null,
        });
    });
};
exports.getAllNutritions = getAllNutritions;
//Find a single nutrtion with an id
const getNutritionById = (req, res) => {
    nutrition_1.Nutrition.findByPk(Number(req.params.id))
        .then((data) => {
        return res.status(200).json({
            status: "Success",
            message: "Nutrition successfully retrieved",
            payload: data,
        });
    })
        .catch((err) => {
        return res.status(500).json({
            status: "Error",
            message: "Something happened while retrieving nutrition. " + err.message,
            payload: null,
        });
    });
};
exports.getNutritionById = getNutritionById;
//Update nutrition by the id in the request
const modifyNutrition = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    //Validate req
    if (!req.body) {
        return res.status(400).json({
            status: "error",
            message: "Content can not be empty.",
            payload: null,
        });
    }
    //save nutrition
    nutrition_1.Nutrition.update(Object.assign({}, req.body), { where: { id: req.params.id } })
        .then((isUpdated) => {
        if (isUpdated) {
            return res.status(200).json({
                status: "success",
                message: "Nutrition successfully updated",
                payload: Object.assign({}, req.body),
            });
        }
        else {
            return res.status(500).json({
                status: "Error",
                message: "Something happened while updating the nutrition.",
                payload: null,
            });
        }
    })
        .catch((err) => {
        res.status(500).json({
            status: "Error",
            message: "Something happened while updating a nutrtion. " + err.message,
            payload: null,
        });
    });
});
exports.modifyNutrition = modifyNutrition;
//Delete a nutrtion with the specific id in the request
const deleteNutrtion = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    try {
        yield nutrition_1.Nutrition.destroy({ where: { id: Number(id) } });
        res.status(200).json({ message: "Nutrtion deleted" });
    }
    catch (error) {
        res.status(500).json({
            message: "Error deleting nutrtion",
            error,
        });
    }
});
exports.deleteNutrtion = deleteNutrtion;
//# sourceMappingURL=nutritionController.js.map