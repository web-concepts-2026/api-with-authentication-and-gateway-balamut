import path, { join } from 'node:path'
import AutoLoad from "@fastify/autoload";
import { fileURLToPath } from "node:url";
import { fastifyStatic } from "@fastify/static";
import { handleRequest } from './hooks/authentication-hook.js';
import { fastifyJwt} from "@fastify/jwt";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Pass --options via CLI arguments in command to enable these options.
export const options = {};

export default async function (fastify, opts) {
  // Place here your custom code!

  // Do not touch the following lines

  // This loads all plugins defined in plugins
  // those should be support plugins that are reused
  // through your application
  fastify.register(AutoLoad, {
    dir: path.join(__dirname, "plugins"),
    options: Object.assign({}, opts),
  });

  // This loads all plugins defined in routes
  // define your routes in one of these
  fastify.register(AutoLoad, {
    dir: path.join(__dirname, "routes"),
    options: Object.assign({}, opts),
  });

  await fastify.register(async function protectedApi(instance) {
    instance.addHook('onRequest', instance.authenticate)
    await instance.register(apiRoutes)
  }, { prefix: '/api' })

  fastify.register(fastifyStatic, {
    root: join(__dirname, "public"),
    prefix: "/"
  });

  fastify.addHook('onRequest', handleRequest)
}
