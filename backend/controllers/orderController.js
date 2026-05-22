const Order = require('../models/Order');
const User = require('../models/User');

const createOrder = async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, itemsPrice, shippingPrice, taxPrice, totalPrice } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400).json({ message: 'No order items' });
    return;
  }

  const order = await Order.create({
    userId: req.user.id,
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
  });

  res.status(201).json(order);
};

const getOrders = async (req, res) => {
  const orders = await Order.findAll({
    include: [{ model: User, attributes: ['id', 'name', 'email'] }],
  });
  res.json(orders);
};

const getOrderById = async (req, res) => {
  const order = await Order.findByPk(req.params.id, {
    include: [{ model: User, attributes: ['id', 'name', 'email'] }],
  });

  if (order) {
    if (order.userId === req.user.id || req.user.role === 'admin') {
      res.json(order);
    } else {
      res.status(403).json({ message: 'Not authorized' });
    }
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
};

const updateOrderStatus = async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (order) {
    await order.update({ status: req.body.status || order.status });
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
};

module.exports = { createOrder, getOrders, getOrderById, updateOrderStatus };
