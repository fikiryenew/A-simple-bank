// TODO: Create a class named BankAccount

// TODO: Add a constructor that takes two parameters: accountHolder and initialBalance (defaults to 0)

// TODO: Add a method getBalance() that returns the current account balance

// TODO: Add a method getAccountInfo() that returns a formatted string: "${accountHolder}: $${balance}"


// Test
const testAccount = new BankAccount('Alex Johnson', 500);

console.log('Initial state:');
console.log(testAccount.getAccountInfo()); // "Alex Johnson: $500"
console.log('Balance:', testAccount.getBalance()); // 500