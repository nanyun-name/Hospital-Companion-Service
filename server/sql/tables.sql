-- AI陪诊平台数据库表结构

USE ai_accompany;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nickname VARCHAR(50) NOT NULL COMMENT '昵称',
  phone VARCHAR(20) NOT NULL UNIQUE COMMENT '手机号',
  password VARCHAR(255) NOT NULL COMMENT '密码',
  avatar VARCHAR(500) DEFAULT '' COMMENT '头像',
  gender ENUM('男', '女', '') DEFAULT '' COMMENT '性别',
  birthday DATE DEFAULT NULL COMMENT '生日',
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 医院表
CREATE TABLE IF NOT EXISTS hospitals (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL COMMENT '医院名称',
  level VARCHAR(20) DEFAULT '' COMMENT '医院等级',
  address VARCHAR(255) DEFAULT '' COMMENT '地址',
  phone VARCHAR(20) DEFAULT '' COMMENT '电话',
  department VARCHAR(255) DEFAULT '' COMMENT '科室',
  description TEXT COMMENT '描述',
  image VARCHAR(500) DEFAULT '' COMMENT '图片',
  rating DECIMAL(2,1) DEFAULT 5.0 COMMENT '评分',
  service_count INT DEFAULT 0 COMMENT '服务次数',
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='医院表';

-- 服务表
CREATE TABLE IF NOT EXISTS services (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL COMMENT '服务名称',
  description TEXT COMMENT '服务描述',
  price DECIMAL(10,2) NOT NULL COMMENT '价格',
  duration VARCHAR(50) DEFAULT '' COMMENT '服务时长',
  icon VARCHAR(50) DEFAULT '' COMMENT '图标',
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='服务表';

-- 陪诊师表
CREATE TABLE IF NOT EXISTS companions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL COMMENT '姓名',
  avatar VARCHAR(500) DEFAULT '' COMMENT '头像',
  gender ENUM('男', '女') DEFAULT '男' COMMENT '性别',
  age INT DEFAULT 0 COMMENT '年龄',
  phone VARCHAR(20) NOT NULL COMMENT '电话',
  hospital_id INT DEFAULT NULL COMMENT '所属医院ID',
  service_count INT DEFAULT 0 COMMENT '服务次数',
  rating DECIMAL(2,1) DEFAULT 5.0 COMMENT '评分',
  experience VARCHAR(100) DEFAULT '' COMMENT '从业经验',
  certificates TEXT COMMENT '资质证书',
  description TEXT COMMENT '个人介绍',
  status ENUM('available', 'busy', 'offline') DEFAULT 'available' COMMENT '状态',
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='陪诊师表';

-- 订单表
CREATE TABLE IF NOT EXISTS orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_no VARCHAR(50) NOT NULL UNIQUE COMMENT '订单号',
  user_id INT NOT NULL COMMENT '用户ID',
  hospital_id INT DEFAULT NULL COMMENT '医院ID',
  service_id INT NOT NULL COMMENT '服务ID',
  companion_id INT DEFAULT NULL COMMENT '陪诊师ID',
  patient_name VARCHAR(50) NOT NULL COMMENT '患者姓名',
  patient_phone VARCHAR(20) NOT NULL COMMENT '患者电话',
  patient_gender ENUM('男', '女') DEFAULT '男' COMMENT '患者性别',
  patient_age INT DEFAULT 0 COMMENT '患者年龄',
  disease_description VARCHAR(255) DEFAULT '' COMMENT '病情描述',
  appointment_date DATE DEFAULT NULL COMMENT '预约日期',
  appointment_time VARCHAR(50) DEFAULT '' COMMENT '预约时间',
  total_price DECIMAL(10,2) DEFAULT 0 COMMENT '总价',
  pay_status ENUM('unpaid', 'paid', 'refunded') DEFAULT 'unpaid' COMMENT '支付状态',
  order_status ENUM('pending', 'confirmed', 'in_service', 'completed', 'cancelled') DEFAULT 'pending' COMMENT '订单状态',
  remark TEXT COMMENT '备注',
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单表';