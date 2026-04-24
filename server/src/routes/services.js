const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const services = await db.query('SELECT * FROM services ORDER BY id ASC');

    res.json({
      success: true,
      message: '获取服务列表成功',
      data: services
    });
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({
      success: false,
      message: '获取服务列表失败'
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const services = await db.query('SELECT * FROM services WHERE id = ?', [id]);

    if (services.length === 0) {
      return res.status(404).json({
        success: false,
        message: '服务不存在'
      });
    }

    res.json({
      success: true,
      message: '获取服务详情成功',
      data: services[0]
    });
  } catch (error) {
    console.error('Get service detail error:', error);
    res.status(500).json({
      success: false,
      message: '获取服务详情失败'
    });
  }
});

module.exports = router;