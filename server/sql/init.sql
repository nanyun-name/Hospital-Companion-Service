-- AI陪诊平台数据库初始化脚本

-- 创建数据库
CREATE DATABASE IF NOT EXISTS ai_accompany CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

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
  rating DECimal(2,1) DEFAULT 5.0 COMMENT '评分',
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

-- 插入测试用户 (密码: 123456)
INSERT INTO users (nickname, phone, password, avatar, gender, birthday) VALUES
('张三', '13800138000', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZRGdjGj/n3.aWjKvRC8v8g/LQ5B3y', 'https://picsum.photos/100/100?random=50', '男', '1990-01-01'),
('李四', '13900139000', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZRGdjGj/n3.aWjKvRC8v8g/LQ5B3y', 'https://picsum.photos/100/100?random=51', '女', '1992-05-15'),
('王五', '13700137000', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZRGdjGj/n3.aWjKvRC8v8g/LQ5B3y', 'https://picsum.photos/100/100?random=52', '男', '1988-08-20');

-- 插入测试医院
INSERT INTO hospitals (name, level, address, phone, department, description, image, rating, service_count) VALUES
('北京协和医院', '三级甲等', '北京市东城区帅府园1号', '010-65296114', '内科,外科,妇产科,儿科', '北京协和医院是集医疗、教学、科研于一体的大型三级甲等综合医院。', 'https://picsum.photos/400/300?random=1', 4.9, 156),
('中国人民解放军总医院', '三级甲等', '北京市海淀区复兴路28号', '010-68182255', '综合科室', '中国人民解放军总医院是全军规模最大的综合性医院。', 'https://picsum.photos/400/300?random=2', 4.8, 132),
('上海华山医院', '三级甲等', '上海市静安区乌鲁木齐中路12号', '021-52889999', '神经外科,手外科', '华山医院以神经外科和手外科著称，在国内外享有很高声誉。', 'https://picsum.photos/400/300?random=3', 4.7, 98),
('广州中山大学附属第一医院', '三级甲等', '广州市越秀区中山二路58号', '020-87755777', '内科,外科', '中山一院是华南地区最好的综合性医院之一。', 'https://picsum.photos/400/300?random=4', 4.6, 87),
('四川大学华西医院', '三级甲等', '成都市武侯区国学巷37号', '028-85422114', '麻醉科,放射科', '华西医院是中国西部疑难危急重症诊疗的国家级中心。', 'https://picsum.photos/400/300?random=5', 4.7, 115),
('武汉同济医院', '三级甲等', '武汉市硚口区解放大道1095号', '027-83662688', '内科,外科', '同济医院是武汉市最大的综合性教学医院。', 'https://picsum.photos/400/300?random=6', 4.5, 76);

-- 插入测试服务
INSERT INTO services (name, description, price, duration, icon) VALUES
('全程陪诊', '专业陪诊师全程陪同就诊，包括挂号、候诊、检查、取药等全流程服务', 299.00, '4小时', 'stethoscope'),
('代跑腿服务', '代为取药、代排队、代取报告等单项服务', 99.00, '1小时', 'shopping-bag'),
('VIP陪诊', '高级陪诊师一对一专属服务，含专车接送，全程尊贵体验', 599.00, '8小时', 'crown'),
('术后护理', '专业护理人员术后陪护，包括用药提醒、伤口护理、健康监测', 399.00, '6小时', 'heart');

-- 插入测试陪诊师
INSERT INTO companions (name, avatar, gender, age, phone, hospital_id, service_count, rating, experience, certificates, description, status) VALUES
('赵医生', 'https://picsum.photos/100/100?random=101', '女', 35, '13800001111', 1, 89, 4.9, '8年陪诊经验', '护士资格证,陪诊师资格证', '擅长内科、儿科陪诊，服务细致入微', 'available'),
('钱护士', 'https://picsum.photos/100/100?random=102', '女', 28, '13800002222', 2, 67, 4.8, '5年陪诊经验', '护士资格证,急救证', '专业外科手术陪同，经验丰富', 'available'),
('孙老师', 'https://picsum.photos/100/100?random=103', '男', 42, '13800003333', 3, 123, 4.9, '12年陪诊经验', '主治医师资格证,陪诊师资格证', '神经外科专家，耐心解答患者疑问', 'busy'),
('李阿姨', 'https://picsum.photos/100/100?random=104', '女', 45, '13800004444', 4, 98, 4.7, '10年陪诊经验', '护士资格证,营养师资格证', '擅长老年患者陪诊，关注心理健康', 'available'),
('周师傅', 'https://picsum.photos/100/100?random=105', '男', 38, '13800005555', 5, 76, 4.8, '6年陪诊经验', '救护证,陪诊师资格证', '术后护理专家，熟悉各大医院流程', 'available'),
('吴姐', 'https://picsum.photos/100/100?random=106', '女', 32, '13800006666', 6, 54, 4.6, '4年陪诊经验', '护士资格证', '产科陪诊专家，温和细心', 'available'),
('郑老师', 'https://picsum.photos/100/100?random=107', '男', 40, '13800007777', 1, 112, 4.9, '9年陪诊经验', '主治医师资格证', 'VIP陪诊首选，服务高端客户', 'busy'),
('王护士', 'https://picsum.photos/100/100?random=108', '女', 29, '13800008888', 2, 45, 4.7, '3年陪诊经验', '护士资格证,急救证', '急诊陪诊，快速响应', 'available'),
('冯医生', 'https://picsum.photos/100/100?random=109', '女', 36, '13800009999', 3, 83, 4.8, '7年陪诊经验', '护士资格证,陪诊师资格证', '儿童陪诊专家，擅长与小朋友沟通', 'available'),
('陈师傅', 'https://picsum.photos/100/100?random=110', '男', 44, '13800001010', 5, 67, 4.6, '8年陪诊经验', '陪诊师资格证', 'VIP陪诊，服务过众多企业高管', 'offline');

-- 插入测试订单
INSERT INTO orders (order_no, user_id, hospital_id, service_id, companion_id, patient_name, patient_phone, patient_gender, patient_age, disease_description, appointment_date, appointment_time, total_price, pay_status, order_status, create_time) VALUES
('ORD20240101001', 1, 1, 1, 1, '张三', '13800138000', '男', 45, '头痛、发热', '2024-01-15', '上午 9:00', 299.00, 'paid', 'completed', '2024-01-10 10:30:00'),
('ORD20240102002', 1, 2, 2, NULL, '张三', '13800138000', '男', 45, '取药', '2024-01-18', '下午 14:00', 99.00, 'paid', 'pending', '2024-01-12 15:20:00'),
('ORD20240103003', 2, 3, 1, 3, '李四', '13900139000', '女', 38, '体检', '2024-01-20', '上午 10:00', 299.00, 'paid', 'in_service', '2024-01-15 09:45:00'),
('ORD20240111004', 3, 5, 3, 7, '王五', '13700137000', '男', 55, ' VIP全面检查', '2024-01-25', '上午 8:00', 599.00, 'paid', 'confirmed', '2024-01-18 14:30:00'),
('ORD20240112005', 1, 4, 4, 5, '张三', '13800138000', '男', 45, '术后复查', '2024-01-28', '下午 15:00', 399.00, 'paid', 'pending', '2024-01-20 11:15:00');