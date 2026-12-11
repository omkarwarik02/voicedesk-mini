import type { Request, Response } from "express";
import { createOrder, listOrders } from "../services/OrderService.js";


const TEST_USER_ID ="test-user";

export async function createOrderHandler(req:Request, res:Response){
    const order = await createOrder(TEST_USER_ID,req.body);
    res.status(200).json({ok:true, order});
}
export async function listOrdersHandler(_req: Request, res: Response) {
  const orders = await  listOrders(TEST_USER_ID);
  res.json({ ok: true, orders });
}