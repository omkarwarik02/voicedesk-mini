import "dotenv/config";
import { z } from "zod";


const envSchema = z.object({
    PORT:z.coerce.number().default(3000),
    DATABASE_URL:z.string().startsWith("postgres","DATABASE_URL must be a Postgres connection string")

})



export const env = envSchema.parse(process.env);