import { z } from "zod";

export const OrderItemInput = z.object({
    name:z.string().trim().min(1,"Item name is required"),
    quantity:z.number().int().positive(),
    unit:z.string().optional(),
})




export const CreateOrderInput = z.object({
customerName: z.string({ error: "Customer name is required" }).trim().min(1, "Customer name is required"),
description:z.string().optional(),
amount:z.number().int().nonnegative(),
dueDate:z.iso.date().optional(),
phoneNumber:z.string().trim().optional(),
    items:z.array(OrderItemInput).min(1, "Add at least one item")
       
})



























export type CreateOrderInput = z.infer<typeof CreateOrderInput>;
