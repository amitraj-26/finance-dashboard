import {
  getSummary,
  getMonthlyTrends
} from '../services/dashboard.service.js';

export const summary = async (req, res) => {
  const data = await getSummary(req.user);
  res.json(data);
};

export const trends = async (req, res) => {
  const data = await getMonthlyTrends(req.user.id);
  res.json(data);
};