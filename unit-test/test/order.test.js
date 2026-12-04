import assert from 'node:assert'
import { describe, test, mock } from 'node:test'
import { processOrder } from '../app.js'

describe('order feature', () => {

    test("that it processes the order correctly", () => {
        const mockedProcessPayment = mock.fn((amount) => {
            // mocking fake data
            console.log("I am mocked...")
            return { id: '123', amount: amount }
        })

        const expected = { id: '123', amount: 100 }

        assert.strictEqual(mockedProcessPayment.mock.callCount(), 0)
        const result = processOrder({ amount: 100 }, { processPayment: mockedProcessPayment })

        assert.deepStrictEqual(result, expected)
        assert.strictEqual(mockedProcessPayment.mock.callCount(), 1)

        const call = mockedProcessPayment.mock.calls[0]
        assert.deepStrictEqual(call.arguments, [100])
    })

})