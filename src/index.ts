import express from 'express';
import user from './auth/auth.router';
import supplier from './suppliers/supplier.router';
import product from './products/product.router';
import order from './orders/order.router';
import orderItem from './order_items/order-item.router';
import payment from './payments/payment.router';

const app = express();

// Middleware
app.use(express.json());

// Routes
user(app);
supplier(app);
product(app);
order(app);
orderItem(app)
payment(app);

app.get('/', (req, res) => {
  res.send('Hello world');
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});