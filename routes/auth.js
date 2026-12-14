const authenticationSchema = {
  body: {
    type: "object",
    required: ["login", "password"],
    additionalProperties: false,
    properties: {
      login: { type: "string", minLength: 3, maxLength: 30 },
      password: { type: "string", minLength: 8, maxLength: 30 },
    },
  },
};

export default async function (fastify, opts) {
  fastify.get(
    "/auth",
    { schema: createUserSchema },
    async function (request, reply) {
      const { login, password } = request.body;
    },
  );
  
}
