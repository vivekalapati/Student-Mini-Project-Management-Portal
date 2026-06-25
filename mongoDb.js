const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'in-progress', 'completed'],
      default: 'pending',
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    dueDate: { type: Date, default: null },
    assignedTo: { type: String, default: '' },
  },
  { timestamps: true }
);

const Task = mongoose.model('Task', TaskSchema);

const mongoDb = {
  async connect(uri) {
    await mongoose.connect(uri);
    console.log('✅  MongoDB connected');
  },

  async getAllTasks({ search, status, sort }) {
    const query = {};
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    if (status && status !== 'all') query.status = status;
    const sortOrder = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };
    const docs = await Task.find(query).sort(sortOrder).lean();
    return docs.map((d) => ({ ...d, id: d._id.toString() }));
  },

  async getTaskById(id) {
    const doc = await Task.findById(id).lean();
    return doc ? { ...doc, id: doc._id.toString() } : null;
  },

  async createTask(data) {
    const doc = await Task.create(data);
    return { ...doc.toObject(), id: doc._id.toString() };
  },

  async updateTask(id, updates) {
    const doc = await Task.findByIdAndUpdate(id, updates, { new: true }).lean();
    return doc ? { ...doc, id: doc._id.toString() } : null;
  },

  async deleteTask(id) {
    const result = await Task.findByIdAndDelete(id);
    return !!result;
  },

  async getStats() {
    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: 'pending' }),
      Task.countDocuments({ status: 'in-progress' }),
      Task.countDocuments({ status: 'completed' }),
    ]);
    return { total, pending, inProgress, completed };
  },
};

module.exports = mongoDb;
