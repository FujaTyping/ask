import { Elysia } from "elysia";
import { autoload } from "elysia-autoload";
import { cors } from '@elysia/cors';

const app = new Elysia()
  .use(cors())
  .use(await autoload())
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);

export type ElysiaApp = typeof app;