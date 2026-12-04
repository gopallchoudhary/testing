// Normalize -> "  Gopal  Choudhary "
import test from 'node:test'
import assert from 'node:assert'
import { normalizeInput } from './app.js'

test("that it trims the spaces", (t) => {
    const result = normalizeInput(" Gopal Choudhary  ")
    const expected = 'Gopal Choudhary'

    assert.strictEqual(result, expected)
})

test("that it returns empty string if the input does not exists", (t) => {
    const result = normalizeInput("")
    const expected = ""

    assert.strictEqual(result, expected)
})

test("that it returns enter valid string when the input is not a strig", (t) => {
    const result = normalizeInput(55)
    const expected = "enter valid string"

    assert.strictEqual(result, expected)
})

test("that it removes extra whitespace", (t) => {
    const result = normalizeInput(" Gopal   Choudhary  ")
    const expected = 'Gopal Choudhary'

    assert.strictEqual(result, expected)
})


test("that capitalizes the input", (t) => {
    const result = normalizeInput("gopal choudhary")
    const expected = 'Gopal Choudhary'

    assert.strictEqual(result, expected)
})
