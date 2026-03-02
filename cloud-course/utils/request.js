

const base_url = 'https://course.myhope365.com/api'

function request (options){
  options.url = base_url + options.url

  return new Promise((resolve,reject)=>{
    wx.request({
      ...options,
      timeout: 1000 * 60 * 10,
      success: (res) => {
        const {statusCode,data} = res
        if(statusCode === 200){
          resolve(data)
          return
        }else{
          wx.showToast({
            title: '当前网络波动请稍后重试！',
          })
        }
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}


export function get(url,data={}){
  return request({
    url,
    data,
    method:'GET'
  })
}

export function post(url,data={},config={
  header:{
    'content-type':'application/x-www-form-urlencoded'
  }
}){
  return request({
    url,
    data,
    method:'POST',
    ...config
  })
}