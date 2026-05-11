import { RequestHandler, Request, Response } from "express";
import { Category } from "../Models/category";
import { Nutrition } from "../Models/nutrition";
import { Product } from "../Models/product";

// Create products
export const createProduct: RequestHandler = (req:Request, res:Response) => {
    //Validate request
    if(!req.body) {
        return res.status(400).json({
            status:"error",
            message: "Content can not be empty",
            payload: null,
        });
    }
    const product = { ...req.body};
    Product.create(product)
        .then((data:Product | null) => {
            res.status(200).json({
                status:"Success",
                message:"Product successfully created",
                payload: data,
            });
        })
        .catch((err) => {
            res.status(500).json({
                status:"error",
                message: "Something happened while creating a product. " + err.message,
                payload: null,
            });
        });
};

// Retrieve all products from the database
export const getAllProducts: RequestHandler = (req:Request, res:Response) => {
    Product.findAll({
        include: [Category, Nutrition],
    })
    .then((data: Product[]) => {
        return res.status(200).json({
            status:"success",
            message:"Products successfully retrieved",
            payload: data,
        });
    })
    .catch((err) => {
        return res.status(500).json({
            status:"Error",
            message:"Something happened while retrieving all products. " + err.message,
            payload:null,
        });
    });
};

//Find a single product with an id
export const getProductsById: RequestHandler = (req:Request, res:Response) => {
    Product.findByPk(Number(req.params.id))
    .then((data: Product | null) => {
        return res.status(200).json({
            status: "Success",
            message:"Product successfully retrieved",
            payload: data,
        });
    })
    .catch((err) =>{
        return res.status(500).json({
            status:"Error",
            message:"Something happened while retrieving product. " + err.message,
            payload: null,
        });
    });
};

//Update product by the id in the request
export const modifyProduct: RequestHandler = async (req:Request, res:Response) => {
    //Validate req
    if(!req.body) {
        return res.status(400).json({
            status:"error",
            message:"Content can not be empty.",
            payload: null,
        });
    }

    //save product
    Product.update({ ...req.body }, { where: { id: req.params.id} })
    .then((isUpdated) =>{
        if(isUpdated) {
            return res.status(200).json({
                status: "success",
                message: "Product successfully updated",
                payload: {...req.body},
            });
        } else {
            return res.status(500).json({
                status:"Error",
                message: "Something happened while updating the product.",
                payload: null,
            });
        }
    })
    .catch((err) => {
        res.status(500).json({
            status:"Error",
            message: "Something happened while updating a product. " +err.message,
            payload: null,
        });
    });
};

//Delete a product with the specific id in the request
export const deleteProduct: RequestHandler = async (req:Request, res:Response): Promise<void> => {
    const {id} = req.params;
    try {
        await Product.destroy({ where: { id: Number(id) } });
        res.status(200).json({ message: "Product deleted"});
    } catch (error) {
        res.status(500).json({
            message: "Error deleting product",
            error,
        });
    }
};
