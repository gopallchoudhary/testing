

export function processOrder(data, dependencies) {
    // some logic

    const paymentInfo = dependencies.processPayment(data.amount)
    return paymentInfo
}

function processPayment(amount) {
    // api calls
    console.log('I am Original...')
    return { id: "123", amount: amount }
}

export function greet(name) {
    return `Hello, ${name}`
}


export function greetInHindi(name) {
    return `Namaste, ${name}`
}