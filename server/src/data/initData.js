const bcrypt = require('bcryptjs');

const users = [
  {
    id: 1,
    nickname: '张三',
    phone: '13800138000',
    password: bcrypt.hashSync('123456', 10),
    avatar: 'https://picsum.photos/100/100?random=50',
    gender: '男',
    birthday: '1990-01-01',
    createTime: '2024-01-01 00:00:00'
  },
  {
    id: 2,
    nickname: '李四',
    phone: '13900139000',
    password: bcrypt.hashSync('123456', 10),
    avatar: 'https://picsum.photos/100/100?random=51',
    gender: '女',
    birthday: '1992-05-15',
    createTime: '2024-01-05 00:00:00'
  },
  {
    id: 3,
    nickname: '王五',
    phone: '13700137000',
    password: bcrypt.hashSync('123456', 10),
    avatar: 'https://picsum.photos/100/100?random=52',
    gender: '男',
    birthday: '1985-08-20',
    createTime: '2024-01-10 00:00:00'
  }
];

const hospitals = [
  {
    id: 1,
    name: '北京协和医院',
    level: '三级甲等',
    address: '北京市东城区帅府园1号',
    phone: '010-65296114',
    departments: '心内科,神经内科,消化内科,骨科,妇科,产科,儿科',
    description: '北京协和医院是集医疗、教学、科研于一体的大型三级甲等综合医院，是国家卫生健康委指定的全国疑难重症诊治指导中心。',
    rating: 4.9,
    serviceCount: 12580,
    avatar: 'https://picsum.photos/200/200?random=1'
  },
  {
    id: 2,
    name: '中国人民解放军总医院',
    level: '三级甲等',
    address: '北京市海淀区复兴路28号',
    phone: '010-68182255',
    departments: '心内科,呼吸内科,肾内科,血液科,肿瘤科,肝胆外科,泌尿外科',
    description: '中国人民解放军总医院是集医疗、保健、教学、科研于一体的大型综合性医院。',
    rating: 4.8,
    serviceCount: 9850,
    avatar: 'https://picsum.photos/200/200?random=2'
  },
  {
    id: 3,
    name: '北京大学第一医院',
    level: '三级甲等',
    address: '北京市西城区西什库大街8号',
    phone: '010-83572211',
    departments: '心内科,肾内科,血液科,普通外科,乳腺外科,计划生育科',
    description: '北京大学第一医院是一所融医疗、教学、科研、预防为一体的大型综合性三级甲等医院。',
    rating: 4.7,
    serviceCount: 8620,
    avatar: 'https://picsum.photos/200/200?random=3'
  },
  {
    id: 4,
    name: '复旦大学附属中山医院',
    level: '三级甲等',
    address: '上海市徐汇区枫林路180号',
    phone: '021-64041990',
    departments: '心内科,消化内科,呼吸内科,胸外科,心脏外科,肝肿瘤外科',
    description: '复旦大学附属中山医院是一所综合性教学医院，集医疗、教学、科研为一体。',
    rating: 4.8,
    serviceCount: 11200,
    avatar: 'https://picsum.photos/200/200?random=4'
  },
  {
    id: 5,
    name: '上海交通大学医学院附属瑞金医院',
    level: '三级甲等',
    address: '上海市黄浦区瑞金二路197号',
    phone: '021-64370045',
    departments: '内分泌科,血液科,烧伤科,心内科,消化内科,感染科',
    description: '瑞金医院是一所集医疗、教学、科研为一体的综合性三级甲等医院。',
    rating: 4.7,
    serviceCount: 9800,
    avatar: 'https://picsum.photos/200/200?random=5'
  },
  {
    id: 6,
    name: '华中科技大学同济医院',
    level: '三级甲等',
    address: '武汉市江岸区解放大道1095号',
    phone: '027-83662688',
    departments: '心内科,消化内科,呼吸内科,妇产科,儿科,骨科,神经外科',
    description: '华中科技大学同济医院是一所集医疗、教学、科研为一体的综合性医院。',
    rating: 4.6,
    serviceCount: 8900,
    avatar: 'https://picsum.photos/200/200?random=6'
  }
];

const services = [
  {
    id: 1,
    name: '全程陪诊',
    icon: '🛒',
    description: '专业陪诊师全程陪伴就医，从挂号到检查到取药，提供一站式服务',
    price: 299,
    unit: '次',
    features: ['全程陪伴', '挂号取药', '排队等候', '翻译病情', '取送结果'],
    hospitalId: null,
    status: 'active'
  },
  {
    id: 2,
    name: '代跑腿',
    icon: '📦',
    description: '代取报告、代取药、代缴费、代挂号等服务，节省您的时间',
    price: 99,
    unit: '次',
    features: ['代取报告', '代取药', '代缴费', '代挂号', '同城快递'],
    hospitalId: null,
    status: 'active'
  },
  {
    id: 3,
    name: 'VIP陪诊',
    icon: '👑',
    description: '高端定制服务，专属陪诊师一对一服务，享受尊贵体验',
    price: 599,
    unit: '次',
    features: ['专属陪诊师', '优先通道', '专车接送', '健康档案', '24小时咨询'],
    hospitalId: null,
    status: 'active'
  },
  {
    id: 4,
    name: '夜间陪诊',
    icon: '🌙',
    description: '24小时急诊陪诊服务，夜间就医不再孤单',
    price: 399,
    unit: '次',
    features: ['24小时服务', '急诊陪同', '夜间交通', '应急处理', '家属通知'],
    hospitalId: null,
    status: 'active'
  }
];

const companions = [
  {
    id: 1,
    name: '李阿姨',
    avatar: 'https://picsum.photos/100/100?random=10',
    age: 45,
    gender: '女',
    hospitalId: 1,
    hospitalName: '北京协和医院',
    services: '全程陪诊,代跑腿',
    rating: 4.9,
    orderCount: 580,
    experience: '8年',
    status: 'available',
    phone: '13800138001',
    description: '李阿姨从事陪诊工作8年，熟悉北京各大医院流程，服务态度好，深受患者信赖。'
  },
  {
    id: 2,
    name: '王大哥',
    avatar: 'https://picsum.photos/100/100?random=11',
    age: 38,
    gender: '男',
    hospitalId: 2,
    hospitalName: '中国人民解放军总医院',
    services: '全程陪诊,VIP陪诊',
    rating: 4.8,
    orderCount: 420,
    experience: '5年',
    status: 'available',
    phone: '13800138002',
    description: '王大哥是退伍军人，做事认真负责，对待患者如同亲人。'
  },
  {
    id: 3,
    name: '张护士',
    avatar: 'https://picsum.photos/100/100?random=12',
    age: 32,
    gender: '女',
    hospitalId: 3,
    hospitalName: '北京大学第一医院',
    services: '全程陪诊,代跑腿,夜间陪诊',
    rating: 4.9,
    orderCount: 680,
    experience: '6年',
    status: 'busy',
    phone: '13800138003',
    description: '张护士曾在医院工作6年，专业知识丰富，能更好地与医生沟通。'
  },
  {
    id: 4,
    name: '陈叔叔',
    avatar: 'https://picsum.photos/100/100?random=13',
    age: 50,
    gender: '男',
    hospitalId: 4,
    hospitalName: '复旦大学附属中山医院',
    services: '代跑腿,VIP陪诊',
    rating: 4.7,
    orderCount: 350,
    experience: '10年',
    status: 'available',
    phone: '13800138004',
    description: '陈叔叔是上海本地人，熟悉上海各大医院，工作细心耐心。'
  }
];

const orders = [
  {
    id: 1,
    orderNo: 'ORD202401150001',
    userId: 1,
    serviceId: 1,
    serviceName: '全程陪诊',
    companionId: 1,
    companionName: '李阿姨',
    hospitalId: 1,
    hospitalName: '北京协和医院',
    department: '心内科',
    patientName: '张三',
    patientPhone: '13800138000',
    patientGender: '男',
    patientAge: 55,
    visitDate: '2024-01-20',
    visitTime: '09:00',
    address: '北京市东城区帅府园1号',
    remark: '需要做心脏检查',
    status: 'pending',
    totalPrice: 299,
    payStatus: 'paid',
    createTime: '2024-01-15 10:30:00',
    updateTime: '2024-01-15 10:35:00'
  },
  {
    id: 2,
    orderNo: 'ORD202401140002',
    userId: 1,
    serviceId: 2,
    serviceName: '代跑腿',
    companionId: 2,
    companionName: '王大哥',
    hospitalId: 2,
    hospitalName: '中国人民解放军总医院',
    department: '取药',
    patientName: '李四',
    patientPhone: '13900139000',
    patientGender: '女',
    patientAge: 42,
    visitDate: '2024-01-18',
    visitTime: '14:00',
    address: '北京市海淀区复兴路28号',
    remark: '代取上周的检查报告',
    status: 'completed',
    totalPrice: 99,
    payStatus: 'paid',
    createTime: '2024-01-14 16:20:00',
    updateTime: '2024-01-18 15:00:00'
  },
  {
    id: 3,
    orderNo: 'ORD202401130003',
    userId: 2,
    serviceId: 3,
    serviceName: 'VIP陪诊',
    companionId: 1,
    companionName: '李阿姨',
    hospitalId: 1,
    hospitalName: '北京协和医院',
    department: '神经内科',
    patientName: '王五',
    patientPhone: '13700137000',
    patientGender: '男',
    patientAge: 65,
    visitDate: '2024-01-22',
    visitTime: '10:00',
    address: '北京市东城区帅府园1号',
    remark: 'VIP专属服务，需要专车接送',
    status: 'processing',
    totalPrice: 599,
    payStatus: 'paid',
    createTime: '2024-01-13 09:15:00',
    updateTime: '2024-01-13 09:20:00'
  }
];

module.exports = {
  users,
  hospitals,
  services,
  companions,
  orders
};