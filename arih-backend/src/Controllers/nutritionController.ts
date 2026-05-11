import { RequestHandler, Request, Response } from "express";
import { Nutrition } from "../Models/nutrition";

// Create nutrition
export const createNutrition: RequestHandler = (req:Request, res:Response) => {
    //Validate request
    if(!req.body) {
        return res.status(400).json({
            status:"error",
            message: "Content can not be empty",
            payload: null,
        });
    }
    const nutrition = { ...req.body};
    Nutrition.create(nutrition)
        .then((data:Nutrition | null) => {
            res.status(200).json({
                status:"Success",
                message:"Nutrition successfully created",
                payload: data,
            });
        })
        .catch((err) => {
            res.status(500).json({
                status:"error",
                message: "Something happened while creating a nutrition. " + err.message,
                payload: null,
            });
        });
};

// Retrieve all nutritions from the database
export const getAllNutritions: RequestHandler = (req:Request, res:Response) => {
    Nutrition.findAll()
    .then((data: Nutrition[]) => {
        return res.status(200).json({
            status:"success",
            message:"Nutritions successfully retrieved",
            payload: data,
        });
    })
    .catch((err) => {
        return res.status(500).json({
            status:"Error",
            message:"Something happened while retrieving all nutritions. " + err.message,
            payload:null,
        });
    });
};

//Find a single nutrtion with an id
export const getNutritionById: RequestHandler = (req:Request, res:Response) => {
    Nutrition.findByPk(Number(req.params.id))
    .then((data: Nutrition | null) => {
        return res.status(200).json({
            status: "Success",
            message:"Nutrition successfully retrieved",
            payload: data,
        });
    })
    .catch((err) =>{
        return res.status(500).json({
            status:"Error",
            message:"Something happened while retrieving nutrition. " + err.message,
            payload: null,
        });
    });
};

//Update nutrition by the id in the request
export const modifyNutrition: RequestHandler = async (req:Request, res:Response) => {
    //Validate req
    if(!req.body) {
        return res.status(400).json({
            status:"error",
            message:"Content can not be empty.",
            payload: null,
        });
    }

    //save nutrition
    Nutrition.update({ ...req.body }, { where: { id: req.params.id} })
    .then((isUpdated) =>{
        if(isUpdated) {
            return res.status(200).json({
                status: "success",
                message: "Nutrition successfully updated",
                payload: {...req.body},
            });
        } else {
            return res.status(500).json({
                status:"Error",
                message: "Something happened while updating the nutrition.",
                payload: null,
            });
        }
    })
    .catch((err) => {
        res.status(500).json({
            status:"Error",
            message: "Something happened while updating a nutrtion. " +err.message,
            payload: null,
        });
    });
};

//Delete a nutrtion with the specific id in the request
export const deleteNutrtion: RequestHandler = async (req:Request, res:Response): Promise<void> => {
    const {id} = req.params;
    try {
        await Nutrition.destroy({ where: { id: Number(id) } });
        res.status(200).json({ message: "Nutrtion deleted"});
    } catch (error) {
        res.status(500).json({
            message: "Error deleting nutrtion",
            error,
        });
    }
};





