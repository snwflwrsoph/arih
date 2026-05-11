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
exports.deleteCategory = exports.modifyCategory = exports.getCategoryById = exports.getAllCategories = exports.createCategory = void 0;
const category_1 = require("../Models/category");
const words_1 = require("../Models/words");
const product_1 = require("../Models/product");
// Create Category
const createCategory = (req, res) => {
    //Validate request
    if (!req.body) {
        return res.status(400).json({
            status: "error",
            message: "Content can not be empty",
            payload: null,
        });
    }
    const category = Object.assign({}, req.body);
    category_1.Category.create(category)
        .then((data) => {
        res.status(200).json({
            status: "Success",
            message: "Category successfully created",
            payload: data,
        });
    })
        .catch((err) => {
        res.status(500).json({
            status: "error",
            message: "Something happened while creating a category. " + err.message,
            payload: null,
        });
    });
};
exports.createCategory = createCategory;
// Retrieve all categories from the database
const getAllCategories = (req, res) => {
    category_1.Category.findAll({
        include: [words_1.Words, product_1.Product],
    })
        .then((data) => {
        return res.status(200).json({
            status: "success",
            message: "Category successfully retrieved",
            payload: data,
        });
    })
        .catch((err) => {
        return res.status(500).json({
            status: "Error",
            message: "Something happened while retrieving all categories. " + err.message,
            payload: null,
        });
    });
};
exports.getAllCategories = getAllCategories;
//Find a single category with an id
const getCategoryById = (req, res) => {
    category_1.Category.findByPk(Number(req.params.id))
        .then((data) => {
        return res.status(200).json({
            status: "Success",
            message: "Category successfully retrieved",
            payload: data,
        });
    })
        .catch((err) => {
        return res.status(500).json({
            status: "Error",
            message: "Something happened while retrieving category. " + err.message,
            payload: null,
        });
    });
};
exports.getCategoryById = getCategoryById;
//Update user by the id in the request
const modifyCategory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    //Validate req
    if (!req.body) {
        return res.status(400).json({
            status: "error",
            message: "Content can not be empty.",
            payload: null,
        });
    }
    //save category
    category_1.Category.update(Object.assign({}, req.body), { where: { id: req.params.id } })
        .then((isUpdated) => {
        if (isUpdated) {
            return res.status(200).json({
                status: "success",
                message: "Category successfully updated",
                payload: Object.assign({}, req.body),
            });
        }
        else {
            return res.status(500).json({
                status: "Error",
                message: "Something happened while updating the category.",
                payload: null,
            });
        }
    })
        .catch((err) => {
        res.status(500).json({
            status: "Error",
            message: "Something happened while updating a category. " + err.message,
            payload: null,
        });
    });
});
exports.modifyCategory = modifyCategory;
//Delete a category with the specific id in the request
const deleteCategory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    try {
        yield category_1.Category.destroy({ where: { id: Number(id) } });
        res.status(200).json({ message: "Category deleted" });
    }
    catch (error) {
        res.status(500).json({
            message: "Error deleting Category",
            error,
        });
    }
});
exports.deleteCategory = deleteCategory;
//# sourceMappingURL=categoryController.js.map