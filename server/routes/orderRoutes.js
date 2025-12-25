const express = require('express');
const router = express.Router();
const { addOrderItems, getOrderById, getOrders } = require('../controllers/orderController');

router.route('/').post(addOrderItems).get(getOrders);
router.route('/:id').get(getOrderById);

module.exports = router;
