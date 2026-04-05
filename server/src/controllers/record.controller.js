import * as service from '../services/record.service.js';

// CREATE
export const create = async (req, res) => {
  try {
    const record = await service.createRecord(req.body, req.user.id);
    res.json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET (ADVANCED)
export const getAll = async (req, res) => {
  try {
    const data = await service.getRecordsAdvanced(req.user, req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
export const update = async (req, res) => {
  try {
    const record = await service.updateRecord(
      req.params.id,
      req.user.id,
      req.body
    );
    res.json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE
export const remove = async (req, res) => {
  try {
    await service.deleteRecord(req.params.id, req.user.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};