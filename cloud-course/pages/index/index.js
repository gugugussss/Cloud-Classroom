Page({
  data: {
    // 登录/注册标签切换：0-登录 1-注册
    currentTab: 0,
    // 登录方式切换：0-账号密码 1-手机号验证码
    loginType: 0,
    // 验证码倒计时
    codeCountDown: 0,
    // 性别选项
    genderList: [{ name: '男', value: '0' }, { name: '女', value: '1' }],
    // 登录表单数据
    loginForm: {
      username: '',
      password: '',
      mobile: '',
      code: '',
      rememberMe: 'true' // 账号密码登录默认true，手机号登录默认false
    },
    // 注册表单数据
    registerForm: {
      mobile: '',
      code: '',
      loginName: '',
      password: '',
      nickname: '',
      sex: 0, // 默认男
      remark: ''
    }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 页面加载时读取本地存储的手机号，自动填充到表单
    this.getSavedMobile();
  },

  // 切换登录/注册标签
  switchTab(e) {
    this.setData({
      currentTab: parseInt(e.currentTarget.dataset.tab)
    });
  },

  // 切换登录方式
  switchLoginType(e) {
    const type = parseInt(e.currentTarget.dataset.type);
    this.setData({
      loginType: type,
      // 切换登录方式时重置对应表单
      loginForm: {
        ...this.data.loginForm,
        username: type === 0 ? this.data.loginForm.username : '',
        password: type === 0 ? this.data.loginForm.password : '',
        mobile: type === 1 ? this.data.loginForm.mobile : '',
        code: type === 1 ? this.data.loginForm.code : '',
        rememberMe: type === 0 ? 'true' : 'false'
      }
    });
  },

  // 登录表单输入处理
  handleLoginInput(e) {
    const key = e.currentTarget.dataset.key;
    this.setData({
      [`loginForm.${key}`]: e.detail.value
    });
  },

  // 注册表单输入处理
  handleRegisterInput(e) {
    const key = e.currentTarget.dataset.key;
    this.setData({
      [`registerForm.${key}`]: e.detail.value
    });
  },

  // 性别选择
  handleGenderChange(e) {
    this.setData({
      [`registerForm.sex`]: e.detail.value
    });
  },

  // 读取本地存储的注册手机号
  getSavedMobile() {
    // wx.getStorageSync 读取本地存储
    const savedMobile = wx.getStorageSync('registeredMobile');
    if (savedMobile) {
      // 读取成功：自动填充到登录/注册表单的手机号输入框
      this.setData({
        'loginForm.mobile': savedMobile,
        'registerForm.mobile': savedMobile
      });
    }
  },

  // 检查手机号是否已注册（读取本地存储验证）
  checkMobileRegistered(mobile) {
    const savedMobile = wx.getStorageSync('registeredMobile');
    return savedMobile === mobile;
  },

  // 发送登录验证码（前端模拟）
  sendLoginCode() {
    const { mobile } = this.data.loginForm;
    if (!this.checkMobileFormat(mobile)) return;

    wx.showLoading({ title: '发送中...' });
    // 模拟网络请求延迟（1秒）
    setTimeout(() => {
      wx.hideLoading();
      // 检查本地是否有该手机号（未注册则提示）
      if (!this.checkMobileRegistered(mobile)) {
        wx.showToast({ title: '该手机号未注册，请先注册', icon: 'none' });
        return;
      }
      wx.showToast({ title: '验证码发送成功（模拟），验证码：123456' });
      // 启动倒计时（60秒）
      this.startCountDown();
    }, 1000);
  },

  // 发送注册验证码（前端模拟，关联本地存储验证）
  sendRegisterCode() {
    const { mobile } = this.data.registerForm;
    if (!this.checkMobileFormat(mobile)) return;

    wx.showLoading({ title: '发送中...' });
    // 模拟网络请求延迟（1秒）
    setTimeout(() => {
      wx.hideLoading();
      // 读取本地存储，判断手机号是否已注册
      if (this.checkMobileRegistered(mobile)) {
        wx.showToast({ title: '该手机号已注册，无需重复注册', icon: 'none' });
        return;
      }
      wx.showToast({ title: '验证码发送成功（模拟），验证码：123456' });
      // 启动倒计时（60秒）
      this.startCountDown();
    }, 1000);
  },

  // 验证码倒计时
  startCountDown() {
    let count = 60;
    this.setData({ codeCountDown: count });
    const timer = setInterval(() => {
      count--;
      this.setData({ codeCountDown: count });
      if (count <= 0) {
        clearInterval(timer);
      }
    }, 1000);
  },

  // 手机号格式校验
  checkMobileFormat(mobile) {
    if (!mobile) {
      wx.showToast({ title: '请输入手机号', icon: 'none' });
      return false;
    }
    const reg = /^1[3-9]\d{9}$/;
    if (!reg.test(mobile)) {
      wx.showToast({ title: '手机号格式错误，请输入11位有效手机号', icon: 'none' });
      return false;
    }
    return true;
  },

  // 账号密码登录提交（前端模拟）
  submitPwdLogin(e) {
    const { username, password } = this.data.loginForm;
    if (!username) {
      wx.showToast({ title: '请输入账号', icon: 'none' });
      return;
    }
    if (!password) {
      wx.showToast({ title: '请输入密码', icon: 'none' });
      return;
    }
    // 简单的密码长度校验
    if (password.length < 6) {
      wx.showToast({ title: '密码长度不能少于6位', icon: 'none' });
      return;
    }

    wx.showLoading({ title: '登录中...' });
    // 模拟网络请求延迟（1.5秒）
    setTimeout(() => {
      // 从本地存储读取用户信息（仅允许本地已注册账号登录）
      const savedUserInfo = wx.getStorageSync('userInfo') || {};
      const registeredLoginName = wx.getStorageSync('registeredLoginName') || '';
      const registeredMobile = wx.getStorageSync('registeredMobile') || '';
      const savedPassword = savedUserInfo.password || '';

      // 1. 必须有本地注册信息
      if (!registeredLoginName || !savedPassword) {
        wx.hideLoading();
        wx.showToast({ title: '本地没有账号信息，请先注册', icon: 'none' });
        return;
      }

      // 2. 校验账号是否存在（支持用注册账号或已保存的 username 登录）
      const matchByLoginName = username === registeredLoginName;
      const matchByUsername = savedUserInfo.username && username === savedUserInfo.username;
      if (!matchByLoginName && !matchByUsername) {
        wx.hideLoading();
        wx.showToast({ title: '账号不存在或未注册', icon: 'none' });
        return;
      }

      // 3. 校验密码是否匹配本地存储
      if (password !== savedPassword) {
        wx.hideLoading();
        wx.showToast({ title: '密码错误，请重试', icon: 'none' });
        return;
      }

      // 4. 账号密码校验通过，更新登录时间等信息
      const userInfo = {
        ...savedUserInfo,
        username: savedUserInfo.username || registeredLoginName,
        loginName: savedUserInfo.loginName || registeredLoginName,
        mobile: savedUserInfo.mobile || registeredMobile || '',
        loginTime: Date.now(),
        loginType: 'password'
      };

      wx.setStorageSync('userInfo', userInfo);
      wx.setStorageSync('isLogin', true);
      wx.setStorageSync('currentUser', userInfo.username);

      wx.hideLoading();
      wx.showToast({ title: '登录成功', icon: 'success' });
      
      // 延迟跳转到课程页
      setTimeout(() => {
        wx.switchTab({ url: '/pages/course/course' });
      }, 1000);
    }, 1500);
  },

  // 手机号验证码登录提交
  submitMobileLogin(e) {
    const { mobile, code } = this.data.loginForm;
    if (!this.checkMobileFormat(mobile)) return;
    if (!code) {
      wx.showToast({ title: '请输入验证码', icon: 'none' });
      return;
    }
    // 验证验证码（固定为123456）
    if (code !== '123456') {
      wx.showToast({ title: '验证码错误，请输入123456', icon: 'none' });
      return;
    }
    // 验证手机号是否已注册（读取本地存储）
    if (!this.checkMobileRegistered(mobile)) {
      wx.showToast({ title: '该手机号未注册，请先注册', icon: 'none' });
      return;
    }

    wx.showLoading({ title: '登录中...' });
    // 模拟网络请求延迟（1.5秒）
    setTimeout(() => {
      // 从本地存储读取用户信息
      const savedUserInfo = wx.getStorageSync('userInfo') || {};
      const savedLoginName = wx.getStorageSync('registeredLoginName') || '';
      const savedNickname = wx.getStorageSync('registeredNickname') || '';
      
      // 构建用户信息对象
      const userInfo = {
        username: savedUserInfo.username || savedLoginName || mobile,
        loginName: savedUserInfo.loginName || savedLoginName || mobile,
        nickname: savedUserInfo.nickname || savedNickname || mobile,
        mobile: mobile,
        password: savedUserInfo.password || '', // 手机号登录不更新密码
        sex: savedUserInfo.sex || 0,
        remark: savedUserInfo.remark || '',
        loginTime: new Date().getTime(),
        loginType: 'mobile'
      };

      // 保存用户信息到本地存储
      wx.setStorageSync('userInfo', userInfo);
      wx.setStorageSync('isLogin', true);
      wx.setStorageSync('currentUser', userInfo.username);

      wx.hideLoading();
      wx.showToast({ title: '登录成功', icon: 'success' });
      
      // 延迟跳转到课程页
      setTimeout(() => {
        wx.switchTab({ url: '/pages/course/course' });
      }, 1000);
    }, 1500);
  },

  // 注册提交（前端模拟，注册成功存储手机号到本地）
  submitRegister(e) {
    const { mobile, code, loginName, password, nickname, sex, remark } = this.data.registerForm;
    // 表单校验
    if (!this.checkMobileFormat(mobile)) return;
    if (!code) {
      wx.showToast({ title: '请输入验证码', icon: 'none' });
      return;
    }
    if (code !== '123456') {
      wx.showToast({ title: '验证码错误，请输入123456', icon: 'none' });
      return;
    }
    if (!loginName) {
      wx.showToast({ title: '请输入登录账号', icon: 'none' });
      return;
    }
    if (!password) {
      wx.showToast({ title: '请输入登录密码', icon: 'none' });
      return;
    }
    if (password.length < 6) {
      wx.showToast({ title: '密码长度不能少于6位', icon: 'none' });
      return;
    }
    if (!nickname) {
      wx.showToast({ title: '请输入昵称', icon: 'none' });
      return;
    }
    // 验证手机号是否已注册（读取本地存储）
    if (this.checkMobileRegistered(mobile)) {
      wx.showToast({ title: '该手机号已注册，无需重复注册', icon: 'none' });
      return;
    }

    wx.showLoading({ title: '注册中...' });
    // 模拟网络请求延迟（1.5秒）
    setTimeout(() => {
      // 构建完整的用户信息对象
      const userInfo = {
        username: loginName,
        loginName: loginName,
        nickname: nickname,
        mobile: mobile,
        password: password, // 注意：实际项目中密码不应该明文存储
        sex: sex,
        remark: remark || '',
        registerTime: new Date().getTime(),
        loginTime: new Date().getTime()
      };

      // 保存完整的用户信息到本地存储
      wx.setStorageSync('userInfo', userInfo);
      wx.setStorageSync('registeredMobile', mobile);
      wx.setStorageSync('registeredNickname', nickname);
      wx.setStorageSync('registeredLoginName', loginName);
      wx.setStorageSync('isLogin', true);
      wx.setStorageSync('currentUser', loginName);
      
      wx.hideLoading();
      wx.showToast({ title: '注册成功', icon: 'success' });
      
      // 注册成功后自动登录并跳转
      setTimeout(() => {
        wx.switchTab({ url: '/pages/course/course' });
      }, 1000);
    }, 1500);
  },

  // 退出登录（前端模拟）
  logout() {
    wx.showLoading({ title: '退出中...' });
    setTimeout(() => {
      wx.hideLoading();
      // 退出时可选择清空本地存储
      // wx.removeStorageSync('registeredMobile');
      wx.showToast({ title: '退出成功（模拟）', icon: 'success' });
      // 模拟跳转到登录页
      // wx.redirectTo({ url: '/pages/index/index' });
    }, 1000);
  },

  // 一键填充示例账号/验证码，方便体验
  fillDemoAccount() {
    this.setData({
      loginForm: {
        ...this.data.loginForm,
        username: 'demo_user',
        password: '123456',
        mobile: '13800000000',
        code: '123456'
      },
      registerForm: {
        ...this.data.registerForm,
        mobile: '13800000000',
        code: '123456',
        loginName: 'demo_user',
        password: '123456',
        nickname: '示例用户',
        sex: 0,
        remark: '演示账号'
      }
    });
    wx.showToast({ title: '已填充示例数据', icon: 'none' });
  }
});