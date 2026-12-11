import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";
import { z } from "zod";



export function Validate(schema:ZodType){
    return (req:Request, res:Response,next:NextFunction) =>{
        const result = schema.safeParse(req.body);
        if(!result.success){
            return res.status(400).json({
                ok:false,
                error:z.flattenError(result.error),
            });
        }

        req.body = result.data;
        next();

    }
}