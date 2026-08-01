import express from 'express';
import { store } from './expenseStore.js';

const app = express();
app.use(express.json());

app.post('/api/expenses', (req, res) => {
  try {
    const expense = store.addExpense(req.body);
    return res.status(201).json(expense);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

app.get('/api/expenses', (req, res) => {
  const { category } = req.query;
  const expenses = store.getAllExpenses(category);
  return res.status(200).json(expenses);
});

app.get('/api/expenses/totals', (req, res) => {
  const totals = store.getTotals();
  return res.status(200).json(totals);
});

app.delete('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const deleted = store.deleteExpense(id);
  if (!deleted) {
    return res.status(404).json({ error: 'Expense not found' });
  }
  return res.status(200).json({ message: 'Expense deleted successfully' });
});

export default app;