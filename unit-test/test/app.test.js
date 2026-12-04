import { test, suite, describe } from 'node:test'
import assert from 'node:assert'
import { greet, greetInHindi } from '../app.js'

describe("Greeting Functions", () => {
    test("that returns the correct greeting", (t) => {
        const actual = greet('Gopal')
        const expected = "Hello, Gopal"
        assert.strictEqual(actual, expected)
    })

    test("that returns the correct greeting in hindi", (t) => {
        const actual = greetInHindi('Gopal')
        const expected = "Namaste, Gopal"
        assert.strictEqual(actual, expected)
    })
})

