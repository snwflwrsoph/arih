import { RequestHandler, Request, Response } from "express";
import { Words } from "../Models/words";

// Create new words
export const createWords: RequestHandler = (req:Request, res:Response) => {
    //Validate request
    if(!req.body) {
        return res.status(400).json({
            status:"error",
            message: "Content can not be empty",
            payload: null,
        });
    }
    const words = { ...req.body};
    Words.create(words)
        .then((data:Words | null) => {
            res.status(200).json({
                status:"Success",
                message:"Words successfully created",
                payload: data,
            });
        })
        .catch((err) => {
            res.status(500).json({
                status:"error",
                message: "Something happened while creating a wprds. " + err.message,
                payload: null,
            });
        });
};

// Retrieve all words from the database
export const getAllWords: RequestHandler = (req:Request, res:Response) => {
    Words.findAll()
    .then((data: Words[]) => {
        return res.status(200).json({
            status:"success",
            message:"Words successfully retrieved",
            payload: data,
        });
    })
    .catch((err) => {
        return res.status(500).json({
            status:"Error",
            message:"Something happened while retrieving all words. " + err.message,
            payload:null,
        });
    });
};

//Find a single Words with an id
export const getWordsById: RequestHandler = (req:Request, res:Response) => {
    Words.findByPk(Number(req.params.id))
    .then((data: Words | null) => {
        return res.status(200).json({
            status: "Success",
            message:"Words successfully retrieved",
            payload: data,
        });
    })
    .catch((err) =>{
        return res.status(500).json({
            status:"Error",
            message:"Something happened while retrieving words. " + err.message,
            payload: null,
        });
    });
};

//Update Words by the id in the request
export const modifyWords: RequestHandler = async (req:Request, res:Response) => {
    //Validate req
    if(!req.body) {
        return res.status(400).json({
            status:"error",
            message:"Content can not be empty.",
            payload: null,
        });
    }

    //save words
    Words.update({ ...req.body }, { where: { id: req.params.id} })
    .then((isUpdated) =>{
        if(isUpdated) {
            return res.status(200).json({
                status: "success",
                message: "Words successfully updated",
                payload: {...req.body},
            });
        } else {
            return res.status(500).json({
                status:"Error",
                message: "Something happened while updating the words.",
                payload: null,
            });
        }
    })
    .catch((err) => {
        res.status(500).json({
            status:"Error",
            message: "Something happened while updating a words. " +err.message,
            payload: null,
        });
    });
};

//Delete a Words with the specific id in the request
export const deleteWords: RequestHandler = async (req:Request, res:Response): Promise<void> => {
    const {id} = req.params;
    try {
        await Words.destroy({ where: { id: Number(id) } });
        res.status(200).json({ message: "Words deleted"});
    } catch (error) {
        res.status(500).json({
            message: "Error deleting words",
            error,
        });
    }
};





