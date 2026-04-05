import prisma from '../config/db.js';

// SUMMARY
export const getSummary = async (user) => {
  const where = user.role === 'ADMIN' ? {} : { userId: user.id };

  const income = await prisma.record.aggregate({
    _sum: { amount: true },
    where: { ...where, type: 'income' }
  });

  const expense = await prisma.record.aggregate({
    _sum: { amount: true },
    where: { ...where, type: 'expense' }
  });

  return {
    income: income._sum.amount || 0,
    expense: expense._sum.amount || 0
  };
};

// MONTHLY TRENDS
export const getMonthlyTrends = async (userId) => {
  const records = await prisma.record.findMany({
    where: { userId }
  });

  const monthly = {};

  records.forEach((r) => {
    const month = new Date(r.date).toISOString().slice(0, 7);

    if (!monthly[month]) {
      monthly[month] = { income: 0, expense: 0 };
    }

    if (r.type === 'income') {
      monthly[month].income += r.amount;
    } else {
      monthly[month].expense += r.amount;
    }
  });

  return Object.entries(monthly).map(([month, data]) => ({
    month,
    ...data
  }));
};
export const getDashboardData = async (user) => {
  const where = user.role === 'ADMIN' ? {} : { userId: user.id };

  const records = await prisma.record.findMany({ where });

  let income = 0;
  let expense = 0;

  records.forEach(r => {
    if (r.type === 'income') income += r.amount;
    else expense += r.amount;
  });

  return {
    income,
    expense,
    total: income - expense,
    records
  };
};