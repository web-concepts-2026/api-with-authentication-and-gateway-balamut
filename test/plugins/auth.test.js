import { test } from "node:test";
import * as assert from "node:assert";
import Fastify from "fastify";
import Auth from "../../plugins/auth.js";

test("authentication plugin send error when JWT is not verified", async (t) => {
  const fastify = Fastify();
  process.env.JWT_SECRET = "t45ttrrtgrt";
  fastify.register(Auth);

  await fastify.ready();

  const request = {
    jwtVerify: () => {
      throw new Error();
    },
  };

  const reply = {
    code: (code) => {
      return reply;
    },
    send: (message) => {
      return "bad";
    },
  };
  assert.equal(await fastify.authenticate(request, reply), "bad");
});

test("authentication plugin handle reply without errors when JWT verified", async (t) => {
  const fastify = Fastify();
  process.env.JWT_SECRET = "t45ttrrtgrt";
  fastify.register(Auth);

  await fastify.ready();

  const request = {
    jwtVerify: () => {
      return;
    },
  };

  const reply = {
    code: (code) => {
      return reply;
    },
    send: (message) => {
      return "bad";
    },
  };
  assert.doesNotThrow(async () => {await fastify.authenticate(request, reply)});
  assert.notEqual(await fastify.authenticate(request, reply), "bad");
});
