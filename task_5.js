class BankAccount {
  #owner;
  #balance;

  constructor(owner, initialBalance = 0) {
    if (initialBalance < 0) {
      throw new Error("Initial balance cannot be negative");
    }
    this.#owner = owner;
    this.#balance = initialBalance;
  }

  // getters / setters
  get owner() {
    return this.#owner;
  }

  set owner(newOwner) {
    if (!newOwner || newOwner.trim() === "") {
      throw new Error("Owner name cannot be empty");
    }
    this.#owner = newOwner;
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {
    if (amount <= 0) {
      console.log("Deposit amount must be positive.");
      return;
    }
    this.#balance += amount;
  }

  withdraw(amount) {
    if (amount <= 0) {
      console.log("Withdrawal amount must be positive.");
      return;
    }
    if (amount > this.#balance) {
      console.log("Insufficient funds. Withdrawal blocked.");
      return;
    }
    this.#balance -= amount;
  }
}


const acc = new BankAccount("Alice", 1000);
acc.deposit(500);
acc.withdraw(300);
acc.withdraw(1500); 
console.log(`Owner: ${acc.owner}, Balance: ${acc.balance.toFixed(2)}`);
