import { Elysia, t } from "elysia";
import { db } from "./db";
import { users } from "./db/schema";

const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;

export const app = new Elysia()
  .get("/", () => ({
    message: "Server is running! Welcome to Bun + Elysia + Drizzle API",
    status: "ok",
    timestamp: new Date().toISOString(),
  }))
  .group("/users", (app) =>
    app
      .get("/", async () => {
        try {
          const allUsers = await db.select().from(users);
          return { success: true, data: allUsers };
        } catch (error: any) {
          return {
            success: false,
            message: "Failed to fetch users (make sure MySQL is running and migrations are applied)",
            error: error.message,
          };
        }
      })
      .post(
        "/",
        async ({ body, set }) => {
          try {
            const result = await db.insert(users).values(body);
            set.status = 201;
            return { success: true, message: "User created successfully", result };
          } catch (error: any) {
            set.status = 500;
            return { success: false, message: "Failed to create user", error: error.message };
          }
        },
        {
          body: t.Object({
            name: t.String(),
            email: t.String(),
          }),
        }
      )
  )
  .listen(port);

console.log(`🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`);
