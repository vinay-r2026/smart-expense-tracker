export class ExpenseStore {
  constructor() {
    this.expenses = new Map();
  }

  reset() {
    this.expenses.clear();
  }

  addExpense({ title, amount, category, date }) {
    if (!title || typeof title !== 'string' || title.trim() === '') {
      throw new Error('Title is required');
    }
    const parsedAmount = Number(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      throw new Error('Amount must be a positive number');
    }
    if (!category || typeof category !== 'string' || category.trim() === '') {
      throw new Error('Category is required');
    }

    const parsedDate = date ? new Date(date) : new Date();
    if (isNaN(parsedDate.getTime())) {
      throw new Error('Invalid date format');
    }

    const expense = {
      id: String(Date.now() + Math.floor(Math.random() * 1000)),
      title: title.trim(),
      amount: Number(parsedAmount.toFixed(2)),
      category: category.trim().toLowerCase(),
      date: parsedDate.toISOString()
    };

    this.expenses.set(expense.id, expense);
    return expense;
  }

  getAllExpenses(categoryFilter = null) {
    const list = Array.from(this.expenses.values());
    if (categoryFilter) {
      const normalizedCategory = categoryFilter.trim().toLowerCase();
      return list.filter((exp) => exp.category === normalizedCategory);
    }
    return list;
  }

  deleteExpense(id) {
    return this.expenses.delete(String(id));
  }

  getTotals() {
    const all = Array.from(this.expenses.values());
    const overallTotal = all.reduce((sum, exp) => sum + exp.amount, 0);

    const byCategory = all.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});

    const formattedByCategory = {};
    for (const [cat, sum] of Object.entries(byCategory)) {
      formattedByCategory[cat] = Number(sum.toFixed(2));
    }

    return {
      total: Number(overallTotal.toFixed(2)),
      byCategory: formattedByCategory
    };
  }
}

export const store = new ExpenseStore();