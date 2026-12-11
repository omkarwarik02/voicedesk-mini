import { pgTable, pgEnum, serial, text, integer, date, timestamp } from "drizzle-orm/pg-core";

export const orderStatus = pgEnum("order_status",["pending", "in_progress", "done"]);



export const  customers = pgTable("customers", {
    id:serial("id").primaryKey(),
    userId:text("user_id").notNull(),
    name:text("name").notNull(),
    phoneNumber:text("phone_number"),
    createdAt:timestamp("created_at").notNull().defaultNow(),

})

export const orders = pgTable("orders",{
    id:serial("id").primaryKey(),
    userId:text("user_id").notNull(),
    customerId:integer("customer_id").notNull().references(() => customers.id,{onDelete:"cascade"}),
    description:text("description"),
    status:orderStatus("status").default("pending").notNull(),
    amount: integer("amount").notNull(),
    dueDate: date("due_date"),
   createdAt:timestamp("created_at").notNull().defaultNow(),
})

export const orderItems = pgTable("order_items",{
    id:serial("id").primaryKey(),
    orderId:integer("order_id").notNull().references(()=> orders.id,{onDelete:"cascade"}),
    name:text("name").notNull(),
    quantity:integer("quantity").notNull(),
    unit:text("unit"),
})



export type Customer = typeof customers.$inferSelect;
export type NewCustomer = typeof customers.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
export type OrderItem = typeof orderItems.$inferSelect;
export type NewOrderItem = typeof orderItems.$inferInsert;

