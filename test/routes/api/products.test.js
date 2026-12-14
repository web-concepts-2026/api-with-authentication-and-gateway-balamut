import { test, mock } from 'node:test'
import * as assert from 'node:assert'
import { build } from '../../helper.js'

test('check if /api/products returns data', async (t) => {
  const app = await build(t)

  mock.method(globalThis, 'fetch', async () => ({
    ok: true,
    status: 200,
    headers: new Headers({ 'content-type': 'application/json' }),
    json: async () => ({
      data: [{ id: 1, name: 'Mock Laptop', price: 999 }]
    })
  }))

  const token = app.jwt.sign({ sub: "boba", login: 'boba', password: 'bobobbobobobo' })

  const res = await app.inject({
    url: '/api/products',
    headers: {"Authorization": `Bearer ${token}`}
  })
  assert.deepStrictEqual(JSON.parse(res.payload), { data: [{ id: 1, name: 'Mock Laptop', price: 999 }] })
})

test('check if /api/products show 401 status code without JWT ', async (t) => {
  const app = await build(t)

  mock.method(globalThis, 'fetch', async () => ({
    ok: true,
    status: 200,
    headers: new Headers({ 'content-type': 'application/json' }),
    json: async () => ({
      data: [{ id: 1, name: 'Mock Laptop', price: 999 }]
    })
  }))

  const res = await app.inject({
    url: '/api/products'
  })
  assert.deepStrictEqual(JSON.parse(res.payload), { error: "Unauthorized" })
})
