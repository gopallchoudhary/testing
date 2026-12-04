

export function fetchData(userId) {
    return {
        id: userId,
        name: "John Doe",
        roles: ['user', 'admin'],
        lastLogin: new Date('2026-01-01T12:00:00Z').toISOString(),
        preferences: {
            notifications: true,
            theme: 'dark'
        }
    }
}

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