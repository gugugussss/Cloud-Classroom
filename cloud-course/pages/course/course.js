Page({
  data: {
    // 轮播图数据
    bannerList: [],
    // 打折课程列表
    discountCourseList: [],
    // 学员专属课程列表
    studentCourseList: [],
    // 分页参数
    pageNum: 1,
    pageSize: 4,
    hasMore: true,
    // 模拟图片地址（适配你的合法域名）
    mockImg: "https://course.myhope365.com/cover/default.png"
  },

  onLoad(options) {
    // 页面加载时请求课程数据
    this.getBannerList();
    this.getDiscountCourseList();
    this.getStudentCourseList();
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.setData({ pageNum: 1, hasMore: true });
    this.getBannerList();
    this.getDiscountCourseList();
    this.getStudentCourseList(() => wx.stopPullDownRefresh());
  },

  // 获取轮播图数据（模拟，后续可替换为真实接口）
  getBannerList() {
    wx.showLoading({ title: '加载轮播图...' });
    setTimeout(() => {
      this.setData({
        bannerList: [
          { bannerFileUrl: '/assets/tabbar/python.png', orderBy: 1, courseId: 101 },
          { bannerFileUrl: '/assets/tabbar/微信小程序.png', orderBy: 2, courseId: 201 },
          { bannerFileUrl: '/assets/tabbar/springboot.png', orderBy: 3, courseId: 204 }
        ]
      });
      wx.hideLoading();
    }, 800);
  },

  // 获取打折课程列表（模拟）
  getDiscountCourseList() {
    setTimeout(() => {
      this.setData({
        discountCourseList: [
          {
            courseId: 101,
            courseTitle: "Python全栈开发实战",
            courseSubtitle: "从入门到精通",
            isFree: "0",
            coursePrice: 299,
            isDiscount: "1",
            discountPrice: 199,
            discountDesc: "限时7折",
            learningNum: 1258,
            coverFileUrl: "/assets/tabbar/python.png"
          },
          {
            courseId: 102,
            courseTitle: "Excel+Python数据分析",
            courseSubtitle: "高效处理业务数据",
            isFree: "0",
            coursePrice: 399,
            isDiscount: "1",
            discountPrice: 259,
            discountDesc: "限时6.5折",
            learningNum: 896,
            coverFileUrl: "/assets/tabbar/excel.png"
          },
          {
            courseId: 103,
            courseTitle: "Figma UI设计",
            courseSubtitle: "零基础掌握界面设计",
            isFree: "0",
            coursePrice: 499,
            isDiscount: "1",
            discountPrice: 329,
            discountDesc: "限时6.6折",
            learningNum: 1560,
            coverFileUrl: "/assets/tabbar/figma.png"
          }
        ]
      });
    }, 1000);
  },

  // 获取学员专属课程列表（模拟）
  getStudentCourseList(callback) {
    wx.showLoading({ title: '加载课程...' });
    setTimeout(() => {
      const newList = [
        {
          courseId: 201,
          courseTitle: "小程序开发实战",
          courseSubtitle: "从零搭建企业级小程序",
          isFree: "0",
          coursePrice: 199,
          isDiscount: "0",
          discountPrice: 199,
          courseLevel: "中级",
          learningNum: 789,
          coverFileUrl: "/assets/tabbar/微信小程序.png"
        },
        {
          courseId: 202,
          courseTitle: "Excel+Python数据分析",
          courseSubtitle: "高效处理业务数据",
          isFree: "1",
          coursePrice: 0,
          isDiscount: "0",
          discountPrice: 0,
          courseLevel: "初级",
          learningNum: 2105,
          coverFileUrl: "/assets/tabbar/excel.png"
        },
        {
          courseId: 203,
          courseTitle: "Figma UI设计",
          courseSubtitle: "零基础掌握界面设计",
          isFree: "0",
          coursePrice: 259,
          isDiscount: "1",
          discountPrice: 189,
          courseLevel: "中级",
          learningNum: 956,
          coverFileUrl: "/assets/tabbar/figma.png"
        },
        {
          courseId: 204,
          courseTitle: "SpringBoot后端开发",
          courseSubtitle: "快速搭建后端服务",
          isFree: "0",
          coursePrice: 399,
          isDiscount: "0",
          discountPrice: 399,
          courseLevel: "高级",
          learningNum: 680,
          coverFileUrl: "/assets/tabbar/springboot.png"
        }
      ];
      
      this.setData({
        studentCourseList: this.data.pageNum === 1 ? newList : [...this.data.studentCourseList, ...newList],
        hasMore: this.data.pageNum < 2 // 模拟2页数据
      });
      wx.hideLoading();
      callback && callback();
    }, 1200);
  },

  // 加载更多学员专属课程
  loadMoreStudentCourse() {
    this.setData({ pageNum: this.data.pageNum + 1 });
    this.getStudentCourseList();
  },

  // 跳转到课程详情页
  goCourseDetail(e) {
    const courseId = e.currentTarget.dataset.courseid;
    wx.navigateTo({
      url: `/pages/courseDetail/courseDetail?courseId=${courseId}`
    });
  },

  // 加载更多打折课程
  loadMoreDiscount() {
    wx.showToast({ title: '已加载全部折扣课程', icon: 'none' });
  },

  // 加载更多学员课程
  loadMoreStudent() {
    wx.showToast({ title: '已加载全部专属课程', icon: 'none' });
  }
});