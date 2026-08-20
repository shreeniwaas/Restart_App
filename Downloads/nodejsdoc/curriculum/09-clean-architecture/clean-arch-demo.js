/**
 * Module 09: Clean Layered Architecture Demonstration (Controller -> Service -> Repository)
 * 
 * Run using: node curriculum/09-clean-architecture/clean-arch-demo.js
 */

// 1. REPOSITORY LAYER (Encapsulates Data Storage / DB Queries)
class UserRepository {
  constructor() {
    this.users = new Map([
      [101, { id: 101, email: 'alex@enterprise.com', balance: 500 }]
    ]);
  }

  async findById(id) {
    return this.users.get(Number(id)) || null;
  }

  async updateBalance(id, newBalance) {
    const user = await this.findById(id);
    if (user) {
      user.balance = newBalance;
      this.users.set(id, user);
    }
    return user;
  }
}

// 2. SERVICE LAYER (Domain Business Logic - Zero Express Dependencies!)
class PaymentService {
  constructor(userRepo) {
    this.userRepo = userRepo; // Dependency Injection
  }

  async processPayment(userId, amount) {
    if (amount <= 0) throw new Error('Payment amount must be greater than zero');
    
    const user = await this.userRepo.findById(userId);
    if (!user) throw new Error(`User #${userId} not found`);

    if (user.balance < amount) {
      throw new Error(`Insufficient funds: Current balance is $${user.balance}`);
    }

    const updatedUser = await this.userRepo.updateBalance(userId, user.balance - amount);
    return { transactionId: `TXN_${Date.now()}`, newBalance: updatedUser.balance };
  }
}

// 3. CONTROLLER LAYER (Express HTTP Adapters)
class PaymentController {
  constructor(paymentService) {
    this.paymentService = paymentService;
  }

  async handlePaymentRequest(req, res) {
    try {
      const { userId, amount } = req.body;
      const result = await this.paymentService.processPayment(userId, amount);
      return res.status(200).json({ success: true, data: result });
    } catch (err) {
      return res.status(400).json({ success: false, error: err.message });
    }
  }
}

// 4. WIRE DEPENDENCIES & RUN SIMULATION
async function main() {
  console.log('🚀 Demonstrating Decoupled Clean Layered Architecture...\n');

  const userRepo = new UserRepository();
  const paymentService = new PaymentService(userRepo);
  const paymentController = new PaymentController(paymentService);

  // Mock Express Request / Response objects
  const req = { body: { userId: 101, amount: 150 } };
  const res = {
    status(code) { this.statusCode = code; return this; },
    json(data) { console.log(`HTTP ${this.statusCode} Response:`, data); }
  };

  console.log('--- Executing Controller Request ---');
  await paymentController.handlePaymentRequest(req, res);
  console.log('\n✅ Layered execution completed successfully!');
}

main();
