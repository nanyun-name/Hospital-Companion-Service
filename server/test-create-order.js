const axios = require('axios');

async function testCreateOrder() {
  try {
    console.log('开始测试创建订单...');
    
    // 1. 先注册一个测试用户
    const testPhone = '139' + Date.now().toString().slice(-8);
    console.log('注册测试用户，手机号:', testPhone);
    
    const registerRes = await axios.post('http://localhost:3002/api/auth/register', {
      nickname: '测试用户',
      phone: testPhone,
      password: '123456'
    });
    console.log('注册成功:', registerRes.data);
    
    const userId = registerRes.data.data.userInfo.id;
    console.log('用户ID:', userId);
    
    // 2. 创建订单
    const orderData = {
      user_id: userId,
      hospital_id: 1,
      service_id: 1,
      companion_id: 1,
      patient_name: '测试患者',
      patient_phone: '13900001111',
      patient_gender: '男',
      patient_age: 35,
      disease_description: '测试订单',
      appointment_date: '2024-05-01',
      appointment_time: '09:00',
      remark: '测试备注'
    };
    
    console.log('\n准备创建订单，数据:', orderData);
    const createRes = await axios.post('http://localhost:3002/api/orders', orderData);
    console.log('创建订单响应:', createRes.data);
    
    if (createRes.data.success) {
      console.log('\n✅ 订单创建成功！订单ID:', createRes.data.data.id);
      console.log('✅ 订单号:', createRes.data.data.order_no);
      
      // 3. 查询订单列表验证
      const listRes = await axios.get('http://localhost:3002/api/orders', {
        params: { user_id: userId }
      });
      console.log('\n订单列表:', JSON.stringify(listRes.data, null, 2));
      
      if (listRes.data.success && listRes.data.data.list.length > 0) {
        console.log('\n✅ 数据库查询成功，订单已保存！');
      }
    } else {
      console.log('\n❌ 订单创建失败:', createRes.data.message);
    }
  } catch (error) {
    console.error('\n❌ 测试失败:', error.message);
    if (error.response) {
      console.error('响应状态:', error.response.status);
      console.error('响应数据:', error.response.data);
    }
    console.error('错误堆栈:', error.stack);
  }
}

testCreateOrder();
