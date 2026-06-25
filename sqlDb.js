const { Sequelize, DataTypes, Op } = require('sequelize');
const { v4: uuidv4 } = require('uuid');

let sequelize;
let Task;

const sqlDb = {
  async connect(dialect, config) {
    if (dialect === 'mysql') {
      sequelize = new Sequelize(config.database, config.user, config.password, {
        host: config.host,
        port: config.port,
        dialect: 'mysql',
        logging: false,
      });
    } else if (dialect === 'postgres') {
      sequelize = new Sequelize(config.database, config.user, config.password, {
        host: config.host,
        port: config.port,
        dialect: 'postgres',
        logging: false,
      });
    }

    await sequelize.authenticate();
    console.log(`✅  ${dialect} connected`);

    Task = sequelize.define('Task', {
      id: { type: DataTypes.STRING, primaryKey: true, defaultValue: () => uuidv4() },
      title: { type: DataTypes.STRING, allowNull: false },
      description: { type: DataTypes.TEXT, defaultValue: '' },
      status: {
        type: DataTypes.ENUM('pending', 'in-progress', 'completed'),
        defaultValue: 'pending',
      },
      priority: {
        type: DataTypes.ENUM('low', 'medium', 'high'),
        defaultValue: 'medium',
      },
      dueDate: { type: DataTypes.DATE, allowNull: true },
      assignedTo: { type: DataTypes.STRING, defaultValue: '' },
    });

    await Task.sync({ alter: true });
  },

  async getAllTasks({ search, status, sort }) {
    const where = {};
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status && status !== 'all') where.status = status;
    const order = [['createdAt', sort === 'oldest' ? 'ASC' : 'DESC']];
    const rows = await Task.findAll({ where, order, raw: true });
    return rows;
  },

  async getTaskById(id) {
    const row = await Task.findByPk(id, { raw: true });
    return row || null;
  },

  async createTask(data) {
    const row = await Task.create({ id: uuidv4(), ...data });
    return row.toJSON();
  },

  async updateTask(id, updates) {
    await Task.update(updates, { where: { id } });
    return this.getTaskById(id);
  },

  async deleteTask(id) {
    const count = await Task.destroy({ where: { id } });
    return count > 0;
  },

  async getStats() {
    const total = await Task.count();
    const pending = await Task.count({ where: { status: 'pending' } });
    const inProgress = await Task.count({ where: { status: 'in-progress' } });
    const completed = await Task.count({ where: { status: 'completed' } });
    return { total, pending, inProgress, completed };
  },
};

module.exports = sqlDb;
