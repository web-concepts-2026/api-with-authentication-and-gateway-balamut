const getProductsSchema = {
  querystring: {
    type: "object",
    properties: {
      page: { type: "integer" },
      limit: { type: "integer" },
    },
  },
};

export default async function (fastify, opts) {
  fastify.get(
    "/products",
    { schema: getProductsSchema },
    async function (request, reply) {
      const { page, limit } = request.query;
      try {
        return (
        await fetch(
          `${process.env.API_BASE_URL}/api/products?page=${page}&limit=${limit}`,
        )
      ).json();
      } catch (e) {
        return reply.code(502).send({ error: e.message });
      }
    },
  );
}
