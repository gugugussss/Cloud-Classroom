Page({
  data: {
    // 表单数据
    formData: {
      oldPassword: '',
      newPassword: '',
      checkNewPassword: '',
      mobile: '',
      code: ''
    },
    // 验证码相关
    codeText: '获取验证码',
    codeDisabled: false,
    countdown: 60,
    // 加载状态
    loading: false,
    // 用户信息
    userInfo: {},
    isLogin: false
  },

  onLoad() {
    // 从本地存储加载用户信息
    this.loadUserInfo();
  },

  onShow() {
    // 页面显示时重新加载用户信息（可能在首页修改了）
    this.loadUserInfo();
  },

  // 加载用户信息
  loadUserInfo() {
    const userInfo = wx.getStorageSync('userInfo') || {};
    const isLogin = wx.getStorageSync('isLogin') || false;
    
    if (isLogin && userInfo.mobile) {
      // 如果已登录，填充用户信息
      this.setData({
        'formData.mobile': userInfo.mobile,
        userInfo: userInfo,
        isLogin: isLogin
      });
    } else {
      // 未登录，尝试从注册信息中获取手机号
      const savedMobile = wx.getStorageSync('registeredMobile') || '';
      if (savedMobile) {
        this.setData({
          'formData.mobile': savedMobile
        });
      }
    }
  },

  // 输入框输入事件
  handleInput(e) {
    const key = e.currentTarget.dataset.key;
    this.setData({
      [`formData.${key}`]: e.detail.value
    });
  },

  // 发送验证码（前端模拟，演示环境）
  sendCode() {
    const mobile = this.data.formData.mobile;
    // 验证手机号格式
    if (!mobile || !/^1[3-9]\d{9}$/.test(mobile)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }

    // 检查是否为已注册用户
    const userInfo = wx.getStorageSync('userInfo') || {};
    const registeredMobile = wx.getStorageSync('registeredMobile') || '';
    if (mobile !== userInfo.mobile && mobile !== registeredMobile) {
      wx.showToast({ title: '该手机号未注册', icon: 'none' });
      return;
    }

    // 禁用验证码按钮
    this.setData({ codeDisabled: true });
    
    // 模拟发送验证码（演示环境）
    wx.showLoading({ title: '发送中...' });
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({ title: '验证码发送成功（演示），验证码：123456', icon: 'success' });
      // 启动倒计时
      this.startCountdown();
    }, 1000);
  },

  // 验证码倒计时
  startCountdown() {
    const timer = setInterval(() => {
      if (this.data.countdown <= 1) {
        clearInterval(timer);
        this.setData({
          countdown: 60,
          codeDisabled: false,
          codeText: '重新获取'
        });
      } else {
        this.setData({
          countdown: this.data.countdown - 1
        });
      }
    }, 1000);
  },

  // 提交修改密码（前端模拟，演示环境）
  submitChangePassword() {
    const { oldPassword, newPassword, checkNewPassword, mobile, code } = this.data.formData;
    
    // 表单验证
    if (!oldPassword) {
      wx.showToast({ title: '请输入旧密码', icon: 'none' });
      return;
    }
    if (!newPassword || newPassword.length < 6 || newPassword.length > 16) {
      wx.showToast({ title: '新密码需6-16位字符', icon: 'none' });
      return;
    }
    if (newPassword !== checkNewPassword) {
      wx.showToast({ title: '两次输入的密码不一致', icon: 'none' });
      return;
    }
    if (!mobile || !/^1[3-9]\d{9}$/.test(mobile)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }
    if (!code || code !== '123456') {
      wx.showToast({ title: '验证码错误，请输入123456', icon: 'none' });
      return;
    }

    // 验证旧密码
    const userInfo = wx.getStorageSync('userInfo') || {};
    if (userInfo.password && oldPassword !== userInfo.password) {
      wx.showToast({ title: '旧密码错误', icon: 'none' });
      return;
    }

    // 提交请求
    this.setData({ loading: true });
    
    // 模拟网络请求延迟
    setTimeout(() => {
      // 更新本地存储的用户信息
      userInfo.password = newPassword; // 注意：实际项目中密码不应该明文存储
      userInfo.updateTime = new Date().getTime();
      wx.setStorageSync('userInfo', userInfo);
      
      wx.showToast({ title: '密码修改成功', icon: 'success' });
      // 清空表单（保留手机号）
      this.setData({
        formData: {
          oldPassword: '',
          newPassword: '',
          checkNewPassword: '',
          mobile: this.data.formData.mobile,
          code: ''
        },
        userInfo: userInfo,
        loading: false
      });
    }, 1500);
  }
});