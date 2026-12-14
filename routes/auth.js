
const authenticationSchema = {
  body: {
    type: "object",
    required: ["login", "password"],
    additionalProperties: false,
    properties: {
      login: { type: "string", minLength: 2, maxLength: 30 },
      password: { type: "string", minLength: 2, maxLength: 30 },
    },
  },
};

export default async function (fastify, opts) {
  fastify.post(                          
    "/auth",                                                    
    { schema: authenticationSchema },
    async function (request, reply) {       
      const { login, password } = request.body;
      if (
        login != process.env.USER_LOGIN ||
        password != process.env.USER_PASSWORD
      ) {
        return reply.code(401).send({ error: "Incorrect login or password" });
      }
      const token = fastify.jwt.sign(
        {
          sub: login,
          login: login
        },
        {
          expiresIn: "15m"
        }
      );
      return reply.code(201).send({ token: `${token}` });
    },
  );
}
