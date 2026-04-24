const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { keyword, level, page = 1, pageSize = 10 } = req.query;

    let sql = 'SELECT * FROM hospitals WHERE 1=1';
    const params = [];

    if (keyword) {
      sql += ' AND (name LIKE ? OR address LIKE ?)';
      params.push(`%${keyword}%`, `%${keyword}%`);
    }

    if (level) {
      sql += ' AND level = ?';
      params.push(level);
    }

    const offset = (page - 1) * pageSize;
    sql += ' ORDER BY service_count DESC LIMIT ? OFFSET ?';
    params.push(parseInt(pageSize), parseInt(offset));

    const hospitals = await db.query(sql, params);

    const countSql = 'SELECT COUNT(*) as total FROM hospitals WHERE 1=1' +
      (keyword ? ' AND (name LIKE ? OR address LIKE ?)' : '') +
      (level ? ' AND level = ?' : '');
    const countParams = keyword ? [`%${keyword}%`, `%${keyword}%`, ...(level ? [level] : [])] : (level ? [level] : []);
    const [{ total }] = await db.query(countSql, countParams);

    res.json({
      success: true,
      message: '获取医院列表成功',
      data: {
        list: hospitals,
        pagination: {
          page: parseInt(page),
          pageSize: parseInt(pageSize),
          total
        }
      }
    });
  } catch (error) {
    console.error('Get hospitals error:', error);
    res.status(500).json({
      success: false,
      message: '获取医院列表失败'
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const hospitals = await db.query('SELECT * FROM hospitals WHERE id = ?', [id]);

    if (hospitals.length === 0) {
      return res.status(404).json({
        success: false,
        message: '医院不存在'
      });
    }

    res.json({
      success: true,
      message: '获取医院详情成功',
      data: hospitals[0]
    });
  } catch (error) {
    console.error('Get hospital detail error:', error);
    res.status(500).json({
      success: false,
      message: '获取医院详情失败'
    });
  }
});

module.exports = router;