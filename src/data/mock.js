const mockHospitals = [
  {
    id: 1,
    name: '北京协和医院',
    level: '三级甲等',
    address: '北京市东城区帅府园1号',
    phone: '010-69156114',
    image: 'https://picsum.photos/400/300?random=1',
    departmentCount: 45,
    rating: 4.9,
    tags: ['综合医院', '疑难病诊治', '国家重点']
  },
  {
    id: 2,
    name: '中国人民解放军总医院',
    level: '三级甲等',
    address: '北京市海淀区复兴路28号',
    phone: '010-68182255',
    image: 'https://picsum.photos/400/300?random=2',
    departmentCount: 38,
    rating: 4.8,
    tags: ['综合医院', '军医院', '国家重点']
  },
  {
    id: 3,
    name: '复旦大学附属华山医院',
    level: '三级甲等',
    address: '上海市静安区乌鲁木齐中路12号',
    phone: '021-52887999',
    image: 'https://picsum.photos/400/300?random=3',
    departmentCount: 42,
    rating: 4.9,
    tags: ['综合医院', '神经外科', '国家重点']
  },
  {
    id: 4,
    name: '上海交通大学医学院附属瑞金医院',
    level: '三级甲等',
    address: '上海市黄浦区瑞金二路197号',
    phone: '021-64370045',
    image: 'https://picsum.photos/400/300?random=4',
    departmentCount: 40,
    rating: 4.8,
    tags: ['综合医院', '内分泌', '国家重点']
  },
  {
    id: 5,
    name: '中山大学附属第一医院',
    level: '三级甲等',
    address: '广州市越秀区中山二路58号',
    phone: '020-87755777',
    image: 'https://picsum.photos/400/300?random=5',
    departmentCount: 36,
    rating: 4.7,
    tags: ['综合医院', '国家重点']
  },
  {
    id: 6,
    name: '四川大学华西医院',
    level: '三级甲等',
    address: '成都市武侯区国学巷37号',
    phone: '028-85422114',
    image: 'https://picsum.photos/400/300?random=6',
    departmentCount: 44,
    rating: 4.9,
    tags: ['综合医院', '国家重点']
  }
]

const mockServices = [
  {
    id: 1,
    name: '全程陪诊',
    description: '专业陪诊师全程陪同就诊，协助挂号、取药、检查等服务',
    price: 199,
    unit: '次',
    duration: '4小时',
    icon: '🛡️',
    features: ['全程陪同', '挂号协助', '取药服务', '检查陪护']
  },
  {
    id: 2,
    name: '代跑腿',
    description: '代取报告、代取药品、代缴费等跑腿服务',
    price: 99,
    unit: '次',
    duration: '2小时',
    icon: '🏃',
    features: ['代取报告', '代取药品', '代缴费用', '全程透明']
  },
  {
    id: 3,
    name: 'VIP陪诊',
    description: '高端定制陪诊服务，一对一专属陪诊，优先通道',
    price: 399,
    unit: '次',
    duration: '8小时',
    icon: '👑',
    features: ['专属陪诊师', '优先通道', '定制服务', '全程VIP待遇']
  },
  {
    id: 4,
    name: '夜间陪诊',
    description: '24小时陪诊服务，特别适合急诊患者',
    price: 299,
    unit: '次',
    duration: '4小时',
    icon: '🌙',
    features: ['24小时服务', '夜间急诊', '紧急陪护', '随时响应']
  }
]

const mockCompanions = [
  {
    id: 1,
    name: '李护士',
    avatar: 'https://picsum.photos/100/100?random=10',
    age: 35,
    gender: '女',
    hospital: '北京协和医院',
    services: [1, 3],
    rating: 4.9,
    orderCount: 328,
    status: 'available',
    tags: ['专业护士', '协和医院', '金牌陪诊师'],
    experience: '10年护理经验'
  },
  {
    id: 2,
    name: '王阿姨',
    avatar: 'https://picsum.photos/100/100?random=11',
    age: 42,
    gender: '女',
    hospital: '北京协和医院',
    services: [1, 2, 4],
    rating: 4.8,
    orderCount: 256,
    status: 'available',
    tags: ['亲和力强', '细心耐心', '好评如潮'],
    experience: '5年陪诊经验'
  },
  {
    id: 3,
    name: '张老师',
    avatar: 'https://picsum.photos/100/100?random=12',
    age: 38,
    gender: '男',
    hospital: '中国人民解放军总医院',
    services: [1, 3],
    rating: 4.9,
    orderCount: 412,
    status: 'busy',
    tags: ['医学背景', '军医院专属', 'VIP服务'],
    experience: '8年陪诊经验'
  },
  {
    id: 4,
    name: '刘姐',
    avatar: 'https://picsum.photos/100/100?random=13',
    age: 40,
    gender: '女',
    hospital: '复旦大学附属华山医院',
    services: [1, 2, 3, 4],
    rating: 4.7,
    orderCount: 189,
    status: 'available',
    tags: ['多医院服务', '经验丰富', '好评连连'],
    experience: '6年陪诊经验'
  }
]

const mockOrders = [
  {
    id: 'DD20240419001',
    serviceName: '全程陪诊',
    serviceIcon: '🛡️',
    hospital: '北京协和医院',
    companion: '李护士',
    status: 'pending',
    statusText: '待支付',
    amount: 199,
    createTime: '2024-04-19 10:30:00',
    visitTime: '2024-04-20 09:00:00',
    patientName: '张三',
    patientPhone: '138****8000'
  },
  {
    id: 'DD20240418002',
    serviceName: 'VIP陪诊',
    serviceIcon: '👑',
    hospital: '复旦大学附属华山医院',
    companion: '张老师',
    status: 'paid',
    statusText: '已支付',
    amount: 399,
    createTime: '2024-04-18 14:20:00',
    visitTime: '2024-04-19 14:00:00',
    patientName: '李四',
    patientPhone: '139****9000'
  },
  {
    id: 'DD20240417003',
    serviceName: '代跑腿',
    serviceIcon: '🏃',
    hospital: '上海交通大学医学院附属瑞金医院',
    companion: '刘姐',
    status: 'completed',
    statusText: '已完成',
    amount: 99,
    createTime: '2024-04-17 08:00:00',
    visitTime: '2024-04-17 10:00:00',
    patientName: '王五',
    patientPhone: '137****7000'
  }
]

export {
  mockHospitals,
  mockServices,
  mockCompanions,
  mockOrders
}