const express = require('express');
const router = express.Router();
const Joi = require('joi');
const Transaction = require('../models/Transaction');

const txSchema = Joi.object({
  type: Joi.string().valid('income', 'expense').required(),
  amount: Joi.number().positive().required(),
  description: Joi.string().max(1000).allow('').optional(),
  category: Joi.string().required(),
  date: Joi.date().required()
});

router.post('/', async (req, res) => {
  const { error, value } = txSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  try {
    const tx = new Transaction(value);
    await tx.save();
    res.status(201).json(tx);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const { type, category, startDate, endDate, limit = 100, page = 1 } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (startDate || endDate) filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);

    const skip = (Math.max(1, Number(page)) - 1) * Number(limit);
    const txs = await Transaction.find(filter).sort({ date: -1 }).skip(skip).limit(Number(limit));
    res.json(txs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const tx = await Transaction.findById(req.params.id);
    if (!tx) return res.status(404).json({ message: 'Not found' });
    res.json(tx);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', async (req, res) => {
  const { error, value } = txSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  try {
    const tx = await Transaction.findByIdAndUpdate(req.params.id, value, { new: true });
    if (!tx) return res.status(404).json({ message: 'Not found' });
    res.json(tx);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const tx = await Transaction.findByIdAndDelete(req.params.id);
    if (!tx) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
