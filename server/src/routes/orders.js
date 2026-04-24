const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const userId = req.query.user_id;
    const { status, page = 1, pageSize = 10 } = req.query;

    let sql = `SELECT o.*,
               h.name as hospital_name,
               s.name as service_name,
               c.name as companion_name,
               u.nickname as user_name,
               u.phone as user_phone
               FROM orders o
               LEFT JOIN hospitals h ON o.hospital_id = h.id
               LEFT JOIN services s ON o.service_id = s.id
               LEFT JOIN companions c ON o.companion_id = c.id
               LEFT JOIN users u ON o.user_id = u.id
               WHERE 1=1`;
    const params = [];

    if (userId) {
      sql += ' AND o.user_id = ?';
      params.push(parseInt(userId));
    }

    if (status) {
      sql += ' AND o.order_status = ?';
      params.push(status);
    }

    const offset = (page - 1) * pageSize;
    sql += ' ORDER BY o.create_time DESC LIMIT ? OFFSET ?';
    params.push(parseInt(pageSize), parseInt(offset));

    const orders = await db.query(sql, params);

    const countSql = 'SELECT COUNT(*) as total FROM orders WHERE 1=1' +
      (userId ? ' AND user_id = ?' : '') +
      (status ? ' AND order_status = ?' : '');
    const countParams = [];
    if (userId) countParams.push(parseInt(userId));
    if (status) countParams.push(status);
    const [{ total }] = await db.query(countSql, countParams);

    res.json({
      success: true,
      message: '获取订单列表成功',
      data: {
        list: orders,
        pagination: {
          page: parseInt(page),
          pageSize: parseInt(pageSize),
          total
        }
      }
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: '获取订单列表失败'
    });
  }
});

router.post('/', async (req, res) => {
  try {
    const {
      user_id,
      hospital_id,
      service_id,
      companion_id,
      patient_name,
      patient_phone,
      patient_gender,
      patient_age,
      disease_description,
      appointment_date,
      appointment_time,
      remark
    } = req.body;

    const orderNo = 'ORD' + Date.now();

    let sql = 'SELECT price FROM services WHERE id = ?';
    const services = await db.query(sql, [service_id]);
    const total_price = services[0]?.price || 0;

    const result = await db.query(
      `INSERT INTO orders (order_no, user_id, hospital_id, service_id, companion_id,
       patient_name, patient_phone, patient_gender, patient_age, disease_description,
       appointment_date, appointment_time, total_price, remark)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [orderNo, user_id, hospital_id, service_id, companion_id,
       patient_name, patient_phone, patient_gender, patient_age, disease_description,
       appointment_date, appointment_time, total_price, remark || '']
    );

    res.json({
      success: true,
      message: '创建订单成功',
      data: {
        id: result.insertId,
        order_no: orderNo
      }
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: '创建订单失败'
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const orders = await db.query(
      `SELECT o.*,
       h.name as hospital_name,
       s.name as service_name,
       c.name as companion_name,
       u.nickname as user_name,
       u.phone as user_phone
       FROM orders o
       LEFT JOIN hospitals h ON o.hospital_id = h.id
       LEFT JOIN services s ON o.service_id = s.id
       LEFT JOIN companions c ON o.companion_id = c.id
       LEFT JOIN users u ON o.user_id = u.id
       WHERE o.id = ?`,
      [id]
    );

    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: '订单不存在'
      });
    }

    res.json({
      success: true,
      message: '获取订单详情成功',
      data: orders[0]
    });
  } catch (error) {
    console.error('Get order detail error:', error);
    res.status(500).json({
      success: false,
      message: '获取订单详情失败'
    });
  }
});

router.put('/:id/pay', async (req, res) => {
  try {
    const { id } = req.params;

    await db.query('UPDATE orders SET pay_status = ?, order_status = ? WHERE id = ?', ['paid', 'paid', id]);

    res.json({
      success: true,
      message: '支付成功'
    });
  } catch (error) {
    console.error('Pay order error:', error);
    res.status(500).json({
      success: false,
      message: '支付失败'
    });
  }
});

router.put('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await db.query('UPDATE orders SET order_status = ? WHERE id = ?', [status, id]);

    res.json({
      success: true,
      message: '状态更新成功'
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      message: '状态更新失败'
    });
  }
});

module.exports = router;