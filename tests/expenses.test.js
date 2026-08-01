import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert';
import request from 'supertest';
import app from '../src/app.js';
import { store } from '../src/expenseStore.js';

describe('Smart Expense Tracker API', () => {
  beforeEach(() => {
    store.reset();
  });

  it('POST /api/expenses - adds an expense successfully', async () => {
    const res = await request(app)
      .post('/api/expenses')
      .send({ title: 'Groceries', amount: 45.50, category: 'Food' });

    assert.strictEqual(res.status, 201);
    assert.strictEqual(res.body.title, 'Groceries');
    assert.strictEqual(res.body.amount, 45.50);
    assert.strictEqual(res.body.category, 'food');
    assert.ok(res.body.id);
  });

  it('POST /api/expenses - fails on missing fields', async () => {
    const res = await request(app)
      .post('/api/expenses')
      .send({ amount: 10, category: 'Food' });

    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.error, 'Title is required');
  });

  it('GET /api/expenses - lists all expenses and filters by category', async () => {
    store.addExpense({ title: 'Apple', amount: 2, category: 'Food' });
    store.addExpense({ title: 'Bus', amount: 5, category: 'Travel' });

    const allRes = await request(app).get('/api/expenses');
    assert.strictEqual(allRes.body.length, 2);

    const filterRes = await request(app).get('/api/expenses?category=Food');
    assert.strictEqual(filterRes.body.length, 1);
    assert.strictEqual(filterRes.body[0].title, 'Apple');
  });

  it('GET /api/expenses/totals - calculates correct sums', async () => {
    store.addExpense({ title: 'Lunch', amount: 15.00, category: 'Food' });
    store.addExpense({ title: 'Dinner', amount: 25.50, category: 'Food' });
    store.addExpense({ title: 'Taxi', amount: 10.00, category: 'Travel' });

    const res = await request(app).get('/api/expenses/totals');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.total, 50.50);
    assert.strictEqual(res.body.byCategory.food, 40.50);
    assert.strictEqual(res.body.byCategory.travel, 10.00);
  });

  it('DELETE /api/expenses/:id - deletes expense by id', async () => {
    const created = store.addExpense({ title: 'Coffee', amount: 4, category: 'Food' });

    const delRes = await request(app).delete(`/api/expenses/${created.id}`);
    assert.strictEqual(delRes.status, 200);

    const getRes = await request(app).get('/api/expenses');
    assert.strictEqual(getRes.body.length, 0);
  });
});