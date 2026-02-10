import dayjs from 'dayjs'

/**
 * 时间日期转换
 * @param date 当前时间，new Date() 格式
 * @param format 需要转换的时间格式字符串
 * @description format 字符串随意，如 `YYYY-mm、YYYY-mm-dd`
 * @description format 季度："YYYY-mm-dd HH:MM:SS QQQQ"
 * @description format 星期："YYYY-mm-dd HH:MM:SS WWW"
 * @description format 几周："YYYY-mm-dd HH:MM:SS ZZZ"
 * @description format 季度 + 星期 + 几周："YYYY-mm-dd HH:MM:SS WWW QQQQ ZZZ"
 * @returns 返回拼接后的时间字符串
 */
export function formatDate(date, format) {
  let we = date.getDay() // 星期
  let z = getWeek(date) // 周
  let qut = Math.floor((date.getMonth() + 3) / 3).toString() // 季度
  const opt = {
    'Y+': date.getFullYear().toString(),
    // 年
    'm+': (date.getMonth() + 1).toString(),
    // 月(月份从0开始，要+1)
    'd+': date.getDate().toString(),
    // 日
    'H+': date.getHours().toString(),
    // 时
    'M+': date.getMinutes().toString(),
    // 分
    'S+': date.getSeconds().toString(),
    // 秒
    'q+': qut // 季度
  }
  // 中文数字 (星期)
  const week = {
    0: '日',
    1: '一',
    2: '二',
    3: '三',
    4: '四',
    5: '五',
    6: '六'
  }
  // 中文数字（季度）
  const quarter = {
    1: '一',
    2: '二',
    3: '三',
    4: '四'
  }
  if (/(W+)/.test(format))
    format = format.replace(
      RegExp.$1,
      RegExp.$1.length > 1 ? (RegExp.$1.length > 2 ? '星期' + week[we] : '周' + week[we]) : week[we]
    )
  if (/(Q+)/.test(format))
    format = format.replace(
      RegExp.$1,
      RegExp.$1.length == 4 ? '第' + quarter[qut] + '季度' : quarter[qut]
    )
  if (/(Z+)/.test(format))
    format = format.replace(RegExp.$1, RegExp.$1.length == 3 ? '第' + z + '周' : z + '')
  for (let k in opt) {
    let r = new RegExp('(' + k + ')').exec(format)
    // 若输入的长度不为1，则前面补零
    if (r)
      format = format.replace(
        r[1],
        RegExp.$1.length == 1 ? opt[k] : opt[k].padStart(RegExp.$1.length, '0')
      )
  }
  return format
}

/**
 * 获取当前日期是第几周
 * @param dateTime 当前传入的日期值
 * @returns 返回第几周数字值
 */
export function getWeek(dateTime) {
  let temptTime = new Date(dateTime.getTime())
  // 周几
  let weekday = temptTime.getDay() || 7
  // 周1+5天=周六
  temptTime.setDate(temptTime.getDate() - weekday + 1 + 5)
  let firstDay = new Date(temptTime.getFullYear(), 0, 1)
  let dayOfWeek = firstDay.getDay()
  let spendDay = 1
  if (dayOfWeek != 0) spendDay = 7 - dayOfWeek + 1
  firstDay = new Date(temptTime.getFullYear(), 0, 1 + spendDay)
  let d = Math.ceil((temptTime.valueOf() - firstDay.valueOf()) / 86400000)
  let result = Math.ceil(d / 7)
  return result
}

/**
 * 将时间转换为 `几秒前`、`几分钟前`、`几小时前`、`几天前`
 * @param param 当前时间，new Date() 格式或者字符串时间格式
 * @param format 需要转换的时间格式字符串
 * @description param 10秒：  10 * 1000
 * @description param 1分：   60 * 1000
 * @description param 1小时： 60 * 60 * 1000
 * @description param 24小时：60 * 60 * 24 * 1000
 * @description param 3天：   60 * 60* 24 * 1000 * 3
 * @returns 返回拼接后的时间字符串
 */
export function formatPast(param, format = 'YYYY-mm-dd') {
  // 传入格式处理、存储转换值
  let _time, _seconds
  // 获取js 时间戳
  let time = new Date().getTime()
  // 是否是对象
  typeof param === 'string' || 'object' ? (_time = new Date(param).getTime()) : (_time = param)
  // 当前时间戳 - 传入时间戳
  time = Number.parseInt(`${time - _time}`)
  if (time < 10000) {
    // 10秒内
    return '刚刚'
  } else if (time < 60000 && time >= 10000) {
    // 超过10秒少于1分钟内
    _seconds = Math.floor(time / 1000)
    return `${_seconds}秒前`
  } else if (time < 3600000 && time >= 60000) {
    // 超过1分钟少于1小时
    _seconds = Math.floor(time / 60000)
    return `${_seconds}分钟前`
  } else if (time < 86400000 && time >= 3600000) {
    // 超过1小时少于24小时
    _seconds = Math.floor(time / 3600000)
    return `${_seconds}小时前`
  } else if (time < 259200000 && time >= 86400000) {
    // 超过1天少于3天内
    _seconds = Math.floor(time / 86400000)
    return `${_seconds}天前`
  } else {
    // 超过3天
    let date = typeof param === 'string' || 'object' ? new Date(param) : param
    return formatDate(date, format)
  }
}

/**
 * 时间问候语
 * @param param 当前时间，new Date() 格式
 * @description param 调用 `formatAxis(new Date())` 输出 `上午好`
 * @returns 返回拼接后的时间字符串
 */
export function formatAxis(param) {
  let hour = new Date(param).getHours()
  if (hour < 6) return '凌晨好'
  else if (hour < 9) return '早上好'
  else if (hour < 12) return '上午好'
  else if (hour < 14) return '中午好'
  else if (hour < 17) return '下午好'
  else if (hour < 19) return '傍晚好'
  else if (hour < 22) return '晚上好'
  else return '夜里好'
}

// 日期格式化
export function parseTime(time, pattern) {
  if (arguments.length === 0 || !time) {
    return null
  }
  const format = pattern || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if (typeof time === 'string' && /^[0-9]+$/.test(time)) {
      time = parseInt(time)
    } else if (typeof time === 'string') {
      time = time
        .replace(new RegExp(/-/gm), '/')
        .replace('T', ' ')
        .replace(new RegExp(/\.[\d]{3}/gm), '')
    }
    if (typeof time === 'number' && time.toString().length === 10) {
      time = time * 1000
    }
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay()
  }
  const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatObj[key]
    // Note: getDay() returns 0 on Sunday
    if (key === 'a') {
      return ['日', '一', '二', '三', '四', '五', '六'][value]
    }
    if (result.length > 0 && value < 10) {
      value = '0' + value
    }
    return value || 0
  })
  return time_str
}

// 日期格式化
export function parseDate(time, pattern) {
  if (arguments.length === 0 || !time) {
    return null
  }
  const format = pattern || '{y}-{m}-{d}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if (typeof time === 'string' && /^[0-9]+$/.test(time)) {
      time = parseInt(time)
    } else if (typeof time === 'string') {
      time = time
        .replace(new RegExp(/-/gm), '/')
        .replace('T', ' ')
        .replace(new RegExp(/\.[\d]{3}/gm), '')
    }
    if (typeof time === 'number' && time.toString().length === 10) {
      time = time * 1000
    }
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay()
  }
  const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatObj[key]
    // Note: getDay() returns 0 on Sunday
    if (key === 'a') {
      return ['日', '一', '二', '三', '四', '五', '六'][value]
    }
    if (result.length > 0 && value < 10) {
      value = '0' + value
    }
    return value || 0
  })
  return time_str
}

//使用dayjs 格式化 支持时间戳，时间文本 '2024-04-17 11:23:27'
export function formatDateByDayjs(date, format = dateTimeStr) {
  if (!date) return ''
  const _time = Number(date) ? Number(date) : new Date(date)
  return dayjs(_time)?.format(format) || null
}

// 从时间区间，根据索引拿对应时间的时间戳
export function getTimeFromRange(timeArr = [], isEnd = false) {
  const startTime = timeArr?.[0] ? dayjs(timeArr?.[0]).valueOf() : null
  let endTime = timeArr?.[1]
    ? isEnd
      ? dayjs(timeArr?.[1]).endOf('day').valueOf()
      : dayjs(timeArr?.[1]).valueOf()
    : null
  return [startTime, endTime]
  // const time = timeArr?.[index] || null
  // return time ? dayjs(time).valueOf() : null
}

export const dateTimeStr = 'YYYY-MM-DD HH:mm:ss'
export const dateStr = 'YYYY-MM-DD'
export const timeStr = 'HH:mm:ss'
//默认的起始与结束时刻 '00:00:00', '23:59:59'
export const defaultTime = [new Date(2000, 1, 1, 0, 0, 0), new Date(2000, 2, 1, 23, 59, 59)]

export function inputFormatter(type = ['中', '英', '数'], val) {
  if (val && typeof val == 'string') {
    switch (true) {
      case type.includes('中') && type.includes('英') && type.includes('数'):
        return val.replace(/[^\u4e00-\u9fa5\da-zA-Z\s]/g, '')
      case type.includes('中') && type.includes('英'):
        return val.replace(/[^\u4e00-\u9fa5a-zA-Z\s]/g, '')
      case type.includes('中') && type.includes('数'):
        return val.replace(/[^\u4e00-\u9fa5\d\s]/g, '')
      case type.includes('英') && type.includes('数'):
        return val.replace(/[^\da-zA-Z\s]/g, '')
      case type.includes('中'):
        return val.replace(/[^\u4e00-\u9fa5\s]/g, '')
      case type.includes('英'):
        return val.replace(/[^a-zA-Z\s]/g, '')
      case type.includes('数'):
        return val.replace(/[^\d\s]/g, '')
    }
  }
  return ''
}

//建议规则：QW+年月+4位随机码，示例：QW2024102830，之前经销商的虚拟入网编码同经销商ERP号
export function generateCode() {
  // 获取当前日期
  const now = new Date();
  // 提取年份，格式为4位数字
  const year = now.getFullYear();
  // 提取月份，并确保月份是两位数
  const month = String(now.getMonth() + 1).padStart(2, '0');
  // 生成4位随机数字
  function generateRandomNumber(length) {
    let result = '';
    for (let i = 0; i < length; i++) {
      // 生成0到9之间的随机数字
      result += Math.floor(Math.random() * 10);
    }
    return result;
  }
  // 生成4位随机数字
  const randomNumber = generateRandomNumber(4);
  // 拼接生成最终的字符串
  const finalCode = `QR${year}${month}${randomNumber}`;
  return finalCode;
}

export default {
  install(app) {
    app.config.globalProperties.parseTime = parseTime
    app.config.globalProperties.parseDate = parseDate
    app.config.globalProperties.dateTimeStr = dateTimeStr
    app.config.globalProperties.dateStr = dateStr
    app.config.globalProperties.timeStr = timeStr
    app.config.globalProperties.inputFormatter = inputFormatter
  }
}
