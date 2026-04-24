const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const config = require('../config/database');
const db = require('../config/db');

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { nickname, phone, password } = req.body;

    if (!nickname || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: '请填写完整的注册信息'
      });
    }

    const existingUsers = await db.query('SELECT * FROM users WHERE phone = ?', [phone]);
    if (existingUsers.length > 0) {
      return res.status(400).json({
        success: false,
        message: '该手机号已注册'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await db.query(
      'INSERT INTO users (nickname, phone, password, avatar, gender, birthday) VALUES (?, ?, ?, ?, ?, ?)',
      [nickname, phone, hashedPassword, '', '', null]
    );

    const token = jwt.sign(
      { id: result.insertId, phone: phone },
      config.jwtSecret,
      { expiresIn: config.jwtExpiresIn }
    );

    res.json({
      success: true,
      message: '注册成功',
      data: {
        token,
        userInfo: {
          id: result.insertId,
          nickname,
          phone,
          avatar: ''
        }
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      success: false,
      message: '注册失败，请稍后重试'
    });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (!phone || !password) {
      return res.status(400).json({
        success: false,
        message: '请填写手机号和密码'
      });
    }

    const users = await db.query('SELECT * FROM users WHERE phone = ?', [phone]);
    const user = users[0];

    if (!user) {
      return res.status(401).json({
        success: false,
        message: '手机号或密码错误'
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: '手机号或密码错误'
      });
    }

    const token = jwt.sign(
      { id: user.id, phone: user.phone },
      config.jwtSecret,
      { expiresIn: config.jwtExpiresIn }
    );

    res.json({
      success: true,
      message: '登录成功',
      data: {
        token,
        userInfo: {
          id: user.id,
          nickname: user.nickname,
          phone: user.phone,
          avatar: user.avatar
        }
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: '登录失败，请稍后重试'
    });
  }
});

router.get('/verify', (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({
        success: false,
        message: '未提供token'
      });
    }

    const decoded = jwt.verify(token, config.jwtSecret);

    res.json({
      success: true,
      message: 'token验证成功',
      data: decoded
    });
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'token已过期'
      });
    }
    res.status(401).json({
      success: false,
      message: 'token无效'
    });
  }
});

module.exports = router;