// In-memory database fallback — no external DB required
const { v4: uuidv4 } = require('uuid');

let tasks = [];

const inMemoryDb = {
  // ── Tasks ──────────────────────────────────────────────────────────────────
  async getAllTasks({ search, status, sort }) {
    let result = [...tasks];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      );
    }

    if (status && status !== 'all') {
      result = result.filter((t) => t.status === status);
    }

    if (sort === 'oldest') {
      result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else {
      // default: newest first
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  },

  async getTaskById(id) {
    return tasks.find((t) => t.id === id) || null;
  },

  async createTask({ title, description, status, priority, dueDate, assignedTo }) {
    const task = {
      id: uuidv4(),
      title,
      description: description || '',
      status: status || 'pending',
      priority: priority || 'medium',
      dueDate: dueDate || null,
      assignedTo: assignedTo || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tasks.push(task);
    return task;
  },

  async updateTask(id, updates) {
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    tasks[idx] = { ...tasks[idx], ...updates, updatedAt: new Date().toISOString() };
    return tasks[idx];
  },

  async deleteTask(id) {
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) return false;
    tasks.splice(idx, 1);
    return true;
  },

  async getStats() {
    const total = tasks.length;
    const pending = tasks.filter((t) => t.status === 'pending').length;
    const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    return { total, pending, inProgress, completed };
  },

  // Seed some demo data so the UI isn't empty on first run
  seed() {
    if (tasks.length > 0) return;
    const now = new Date();
    const demos = [
      {
        title: 'Design System Architecture',
        description: 'Plan microservices layout and define API contracts for the portal.',
        status: 'completed',
        priority: 'high',
        assignedTo: 'Alice',
        dueDate: new Date(now - 5 * 86400000).toISOString(),
      },
      {
        title: 'Implement Authentication Module',
        description: 'Build JWT-based login and registration with refresh tokens.',
        status: 'in-progress',
        priority: 'high',
        assignedTo: 'Bob',
        dueDate: new Date(now + 2 * 86400000).toISOString(),
      },
      {
        title: 'Create Dashboard UI',
        description: 'Develop responsive dashboard with statistics cards and charts.',
        status: 'in-progress',
        priority: 'medium',
        assignedTo: 'Carol',
        dueDate: new Date(now + 4 * 86400000).toISOString(),
      },
      {
        title: 'Write Unit Tests',
        description: 'Achieve 80% code coverage for all backend service modules.',
        status: 'pending',
        priority: 'medium',
        assignedTo: 'Dave',
        dueDate: new Date(now + 7 * 86400000).toISOString(),
      },
      {
        title: 'Database Schema Migration',
        description: 'Migrate existing data to the new normalized schema.',
        status: 'pending',
        priority: 'low',
        assignedTo: 'Eve',
        dueDate: new Date(now + 10 * 86400000).toISOString(),
      },
    ];

    demos.forEach((d) => {
      tasks.push({
        id: uuidv4(),
        ...d,
        description: d.description || '',
        createdAt: new Date(now - Math.random() * 10 * 86400000).toISOString(),
        updatedAt: new Date().toISOString(),
      });
    });
  },
};

module.exports = inMemoryDb;
