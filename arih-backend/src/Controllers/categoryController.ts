import { RequestHandler, Request, Response } from "express";
import { Category } from "../Models/category";
import { Words } from "../Models/words";
import { Product } from "../Models/product";
// Create Category
export const createCategory: RequestHandler = (req:Request, res:Response) => {
    //Validate request
    if(!req.body) {
        return res.status(400).json({
            status:"error",
            message: "Content can not be empty",
            payload: null,
        });
    }
    const category = { ...req.body};
    Category.create(category)
        .then((data:Category | null) => {
            res.status(200).json({
                status:"Success",
                message:"Category successfully created",
                payload: data,
            });
        })
        .catch((err) => {
            res.status(500).json({
                status:"error",
                message: "Something happened while creating a category. " + err.message,
                payload: null,
            });
        });
};

// Retrieve all categories from the database
export const getAllCategories: RequestHandler = (req:Request, res:Response) => {
    Category.findAll({
        include: [Words, Product],
    })
    .then((data: Category[]) => {
        return res.status(200).json({
            status:"success",
            message:"Category successfully retrieved",
            payload: data,
        });
    })
    .catch((err) => {
        return res.status(500).json({
            status:"Error",
            message:"Something happened while retrieving all categories. " + err.message,
            payload:null,
        });
    });
};

//Find a single category with an id
export const getCategoryById: RequestHandler = (req:Request, res:Response) => {
    Category.findByPk(Number(req.params.id))
    .then((data: Category | null) => {
        return res.status(200).json({
            status: "Success",
            message:"Category successfully retrieved",
            payload: data,
        });
    })
    .catch((err) =>{
        return res.status(500).json({
            status:"Error",
            message:"Something happened while retrieving category. " + err.message,
            payload: null,
        });
    });
};

//Update user by the id in the request
export const modifyCategory: RequestHandler = async (req:Request, res:Response) => {
    //Validate req
    if(!req.body) {
        return res.status(400).json({
            status:"error",
            message:"Content can not be empty.",
            payload: null,
        });
    }

    //save category
    Category.update({ ...req.body }, { where: { id: req.params.id} })
    .then((isUpdated) =>{
        if(isUpdated) {
            return res.status(200).json({
                status: "success",
                message: "Category successfully updated",
                payload: {...req.body},
            });
        } else {
            return res.status(500).json({
                status:"Error",
                message: "Something happened while updating the category.",
                payload: null,
            });
        }
    })
    .catch((err) => {
        res.status(500).json({
            status:"Error",
            message: "Something happened while updating a category. " +err.message,
            payload: null,
        });
    });
};

//Delete a category with the specific id in the request
export const deleteCategory: RequestHandler = async (req:Request, res:Response): Promise<void> => {
    const {id} = req.params;
    try {
        await Category.destroy({ where: { id: Number(id) } });
        res.status(200).json({ message: "Category deleted"});
    } catch (error) {
        res.status(500).json({
            message: "Error deleting Category",
            error,
        });
    }
};





