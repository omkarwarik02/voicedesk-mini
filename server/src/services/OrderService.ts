import { desc, eq } from "drizzle-orm";
import { db } from "../Db/client.js";
import { customers, orders, orderItems } from "../Db/schema.js";
import type { CreateOrderInput } from "../validation/order.schema.js";

export async function createOrder(userId:string, input:CreateOrderInput){
return db.transaction(async (tx) => {
    const [customer] = await tx
    .insert(customers)
    .values({ userId, name:input.customerName, phoneNumber:input.phoneNumber})
    .returning();

if (!customer) throw new Error("Failed to create customer");
    const [order] = await tx
    .insert(orders)
    .values({userId,customerId:customer.id,description:input.description,amount:input.amount,dueDate:input.dueDate})
    .returning()
    if (!order) throw new Error("Failed to create order");


    await tx.insert(orderItems).values(
        input.items.map((item) =>({
            orderId:order.id,
            name:item.name,
            quantity:item.quantity,
            unit:item.unit
        }))
    )

    return order;
})



}

export async function listOrders(userId:string){
    return db
    .select()
    .from(orders)
    .where(eq(orders.userId, userId))
    .orderBy(desc(orders.createdAt ))
}