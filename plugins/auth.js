import fp from "fastify-plugin";
import fastifyJwt from "@fastify/jwt";

export default fp(async function authPlugin(fastify) {
  await fastify.register(fastifyJwt, {
    secret: process.env.JWT_SECRET,
  });

  fastify.decorate("authenticate", async function (request, reply) {
    try {
      await request.jwtVerify();
    } catch (err) {
      return reply.code(401).send({ error: "Unauthorized" });
    }
  });

  fastify.addHook("onRequest", async function (request, reply) {
    const pathname = request.url.split("?")[0];

    if (pathname === "/api" || pathname.startsWith("/api/")) {
      return fastify.authenticate(request, reply);
    }
  });
});
