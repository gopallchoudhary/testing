import assert from 'node:assert'
import { describe, test, mock, it } from 'node:test'
import { fetchData } from '../app.js'

describe("User feature", () => {
    it("it fetches the data from server", (t) => {
        const data = fetchData(1)

        t.assert.snapshot(data)
    })
})