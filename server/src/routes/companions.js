const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { hospital_id, status, keyword, page = 1, pageSize = 10 } = req.query;

    let sql = 'SELECT c.*, h.name as hospital_name FROM companions c LEFT JOIN hospitals h ON c.hospital_id = h.id WHERE 1=1';
    const params = [];

    if (hospital_id) {
      sql += ' AND c.hospital_id = ?';
      params.push(parseInt(hospital_id));
    }

    if (status) {
      sql += ' AND c.status = ?';
      params.push(status);
    }

    if (keyword) {
      sql += ' AND (c.name LIKE ? OR c.experience LIKE ?)';
      params.push(`%${keyword}%`, `%${keyword}%`);
    }

    const offset = (page - 1) * pageSize;
    sql += ' ORDER BY c.service_count DESC LIMIT ? OFFSET ?';
    params.push(parseInt(pageSize), parseInt(offset));

    const companions = await db.query(sql, params);

    const countSql = 'SELECT COUNT(*) as total FROM companions WHERE 1=1' +
      (hospital_id ? ' AND hospital_id = ?' : '') +
      (status ? ' AND status = ?' : '') +
      (keyword ? ' AND (name LIKE ? OR experience LIKE ?)' : '');
    const countParams = [];
    if (hospital_id) countParams.push(parseInt(hospital_id));
    if (status) countParams.push(status);
    if (keyword) countParams.push(`%${keyword}%`, `%${keyword}%`);
    const [{ total }] = await db.query(countSql, countParams);

    res.json({
      success: true,
      message: '获取陪诊师列表成功',
      data: {
        list: companions,
        pagination: {
          page: parseInt(page),
          pageSize: parseInt(pageSize),
          total
        }
      }
    });
  } catch (error) {
    console.error('Get companions error:', error);
    res.status(500).json({
      success: false,
      message: '获取陪诊师列表失败'
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const companions = await db.query(
      'SELECT c.*, h.name as hospital_name FROM companions c LEFT JOIN hospitals h ON c.hospital_id = h.id WHERE c.id = ?',
      [id]
    );

    if (companions.length === 0) {
      return res.status(404).json({
        success: false,
        message: '陪诊师不存在'
      });
    }

    res.json({
      success: true,
      message: '获取陪诊师详情成功',
      data: companions[0]
    });
  } catch (error) {
    console.error('Get companion detail error:', error);
    res.status(500).json({
      success: false,
      message: '获取陪诊师详情失败'
    });
  }
});

module.exports = router;