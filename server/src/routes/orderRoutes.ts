import { Router } from "express";
import { Validate } from "../middleware/Validate.js";
import { CreateOrderInput } from "../validation/order.schema.js";
import { createOrderHandler, listOrdersHandler } from "../controllers/orderController.js";

export const orderRouter = Router();

orderRouter.post("/", Validate(CreateOrderInput), createOrderHandler);
orderRouter.get("/", listOrdersHandler);