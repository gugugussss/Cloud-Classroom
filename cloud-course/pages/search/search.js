Page({
  data: {
    inputText: '',     // 用户输入的问题
    chatList: [],      // 对话列表
    isLoading: false,  // 加载状态
    errorMsg: '',      // 错误提示
    scrollTop: 0,      // 滚动条位置
    refreshing: false  // 下拉刷新状态
  },

  // 输入框内容变化
  onInputChange(e) {
    const inputValue = e.detail.value;
    console.log('输入框内容：', inputValue);
    this.setData({
      inputText: inputValue,
      errorMsg: ''
    });
  },

  // 发送消息
  sendMsg() {
    console.log('发送按钮点击事件触发！');
    const question = this.data.inputText.trim();
    if (!question) {
      wx.showToast({
        title: '请输入有效的问题~',
        icon: 'none',
        duration: 2000
      });
      return;
    }

    this.setData({
      isLoading: true,
      errorMsg: ''
    });
    const newChatList = [...this.data.chatList, { role: 'user', content: question }];
    this.setData({
      chatList: newChatList,
      inputText: ''
    });

    this.setScrollToBottom();

    // 智谱AI配置
    const zhipuConfig = {
      apiKey: '9429897324064a7cb24752c19c0fc282.ZTjLXAypln8OPGiL',
      apiUrl: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
      model: 'glm-4-flash'
    };

    // 发起请求
    wx.request({
      url: zhipuConfig.apiUrl,
      method: 'POST',
      header: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${zhipuConfig.apiKey}`
      },
      data: {
        model: zhipuConfig.model,
        messages: newChatList,
        temperature: 0.7,
        max_tokens: 2048,
        stream: false
      },
      success: (res) => {
        console.log('智谱AI返回：', res);
        if (res.statusCode === 200 && res.data?.choices?.length > 0) {
          const aiAnswer = res.data.choices[0].message.content || '抱歉，我没理解你的意思~';
          this.setData({
            chatList: [...newChatList, { role: 'assistant', content: aiAnswer }]
          });
          this.setScrollToBottom();
        } else {
          this.setData({
            errorMsg: res.data?.error?.message || 'AI回答异常，请稍后重试'
          });
        }
      },
      fail: (err) => {
        console.error('请求失败：', err);
        let errorMsg = '';
        if (err.errMsg.includes('url not in domain list')) {
          errorMsg = '本地开发需勾选「不校验合法域名」';
        } else {
          errorMsg = `网络错误：${err.errMsg}`;
        }
        this.setData({ errorMsg });
      },
      complete: () => {
        console.log('请求完成，关闭加载');
        this.setData({ isLoading: false });
      }
    });
  },

  // 滚动到底部
  setScrollToBottom() {
    setTimeout(() => {
      this.setData({ scrollTop: 999999 });
    }, 100);
  },

  // 下拉刷新清空对话
  clearChat() {
    this.setData({ 
      chatList: [], 
      errorMsg: '',
      refreshing: true 
    });
    // 模拟刷新动画
    setTimeout(() => {
      this.setData({ refreshing: false });
      wx.stopPullDownRefresh();
    }, 500);
  }
});