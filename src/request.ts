import axios from 'axios'
import { message } from 'ant-design-vue'
import { API_BASE_URL } from '@/config/env'

const STATIC_IMAGE_URL =
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'

const STATIC_LOGIN_USER: API.LoginUserVO = {
  id: 10001,
  userAccount: 'demo_user',
  userName: '演示用户',
  userAvatar: STATIC_IMAGE_URL,
  userProfile: '这是用于前端演示的静态账号',
  userRole: 'admin',
  createTime: '2026-04-01T08:00:00.000Z',
  updateTime: '2026-04-07T08:00:00.000Z',
}

const STATIC_APPS: API.AppVO[] = [
  {
    id: 20001,
    appName: '企业官网生成器',
    cover: STATIC_IMAGE_URL,
    initPrompt: '生成一个企业官网，包含首页、产品页、联系页。',
    codeGenType: 'VUE_PROJECT',
    modelKey: 'deepseek-chat',
    deployKey: 'demo-enterprise',
    priority: 99,
    userId: 10001,
    createTime: '2026-04-05T08:00:00.000Z',
    updateTime: '2026-04-07T08:00:00.000Z',
    deployedTime: '2026-04-07T08:30:00.000Z',
    user: {
      id: 10001,
      userName: '演示用户',
      userAvatar: STATIC_IMAGE_URL,
      userRole: 'admin',
      userAccount: 'demo_user',
      userEmail: 'demo@example.com',
      createTime: '2026-04-01T08:00:00.000Z',
    },
  },
  {
    id: 20002,
    appName: '作品展示网站',
    cover: STATIC_IMAGE_URL,
    initPrompt: '制作一个图片作品展示站点，支持分类筛选。',
    codeGenType: 'VUE_PROJECT',
    modelKey: 'qwen/qwen3.5-122b-a10b',
    deployKey: 'demo-portfolio',
    priority: 0,
    userId: 10001,
    createTime: '2026-04-06T08:00:00.000Z',
    updateTime: '2026-04-07T08:00:00.000Z',
    deployedTime: '2026-04-07T09:00:00.000Z',
    user: {
      id: 10001,
      userName: '演示用户',
      userAvatar: STATIC_IMAGE_URL,
      userRole: 'admin',
      userAccount: 'demo_user',
      userEmail: 'demo@example.com',
      createTime: '2026-04-01T08:00:00.000Z',
    },
  },
  {
    id: 20003,
    appName: '待办清单应用',
    cover: STATIC_IMAGE_URL,
    initPrompt: '实现待办列表，支持增删改查和本地存储。',
    codeGenType: 'VUE_PROJECT',
    modelKey: 'deepseek-ai/deepseek-v3.2',
    deployKey: 'demo-todo',
    priority: 99,
    userId: 10001,
    createTime: '2026-04-07T08:00:00.000Z',
    updateTime: '2026-04-07T08:00:00.000Z',
    deployedTime: '2026-04-07T09:20:00.000Z',
    user: {
      id: 10001,
      userName: '演示用户',
      userAvatar: STATIC_IMAGE_URL,
      userRole: 'admin',
      userAccount: 'demo_user',
      userEmail: 'demo@example.com',
      createTime: '2026-04-01T08:00:00.000Z',
    },
  },
]

const STATIC_VERSIONS: API.AppVersionVO[] = [
  {
    id: 30001,
    appId: 20001,
    versionNum: 3,
    versionTag: 'v1.2.0',
    deployKey: 'demo-enterprise',
    deployUrl: 'https://example.com/demo-enterprise',
    deployedTime: '2026-04-07T08:30:00.000Z',
    remark: '首页视觉升级',
    createTime: '2026-04-07T08:30:00.000Z',
    user: {
      id: 10001,
      userName: '演示用户',
      userAvatar: STATIC_IMAGE_URL,
      userRole: 'admin',
      userAccount: 'demo_user',
      userEmail: 'demo@example.com',
      createTime: '2026-04-01T08:00:00.000Z',
    },
  },
  {
    id: 30000,
    appId: 20001,
    versionNum: 2,
    versionTag: 'v1.1.0',
    deployKey: 'demo-enterprise',
    deployUrl: 'https://example.com/demo-enterprise',
    deployedTime: '2026-04-06T08:30:00.000Z',
    remark: '新增产品页',
    createTime: '2026-04-06T08:30:00.000Z',
    user: {
      id: 10001,
      userName: '演示用户',
      userAvatar: STATIC_IMAGE_URL,
      userRole: 'admin',
      userAccount: 'demo_user',
      userEmail: 'demo@example.com',
      createTime: '2026-04-01T08:00:00.000Z',
    },
  },
]

const STATIC_CHAT_HISTORY: API.ChatHistory[] = [
  {
    id: 40001,
    appId: 20001,
    userId: 10001,
    messageType: 'user',
    message: '帮我把首页 Banner 改成科技感风格。',
    createTime: '2026-04-07T09:10:00.000Z',
  },
  {
    id: 40002,
    appId: 20001,
    userId: 10001,
    messageType: 'assistant',
    message: '已更新首页 Banner，包含渐变背景与主按钮。',
    createTime: '2026-04-07T09:10:10.000Z',
  },
]

const STATIC_USERS: API.UserVO[] = [
  {
    id: 10001,
    userAccount: 'demo_user',
    userEmail: 'demo@example.com',
    userName: '演示用户',
    userAvatar: STATIC_IMAGE_URL,
    userProfile: '用于演示前端页面联调',
    userRole: 'admin',
    createTime: '2026-04-01T08:00:00.000Z',
  },
  {
    id: 10002,
    userAccount: 'visitor_a',
    userEmail: 'visitor@example.com',
    userName: '普通访客',
    userAvatar: STATIC_IMAGE_URL,
    userProfile: '体验账号',
    userRole: 'user',
    createTime: '2026-04-02T08:00:00.000Z',
  },
]

const STATIC_CODE_FILES = [
  { name: 'App.vue', path: '/src/App.vue', type: 'file' },
  { name: 'main.ts', path: '/src/main.ts', type: 'file' },
  { name: 'styles.css', path: '/src/styles.css', type: 'file' },
]

const STATIC_CODE_CONTENT_MAP: Record<string, string> = {
  '/src/App.vue': `<template>
  <main class="container">
    <h1>静态演示页面</h1>
    <p>当前内容来自静态数据填充。</p>
  </main>
</template>

<style scoped>
.container { padding: 24px; font-family: Arial, sans-serif; }
</style>
`,
  '/src/main.ts': `import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
`,
  '/src/styles.css': `body { margin: 0; background: #f5f7fa; }`,
}

function toPath(url?: string): string {
  if (!url) return ''
  try {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return new URL(url).pathname
    }
    return new URL(url, 'http://localhost').pathname
  } catch (error) {
    return url
  }
}

function ok<T>(data: T, messageText = 'ok') {
  return { code: 0, data, message: messageText }
}

function pageResult<T>(records: T[], pageNum = 1, pageSize = 10) {
  return {
    records,
    pageNumber: pageNum,
    pageSize,
    totalPage: 1,
    totalRow: records.length,
  }
}

// 创建 Axios 实例
const myAxios = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  withCredentials: true,
})

// 静态数据填充：开始（统一拦截后端接口，返回前端演示数据）
myAxios.defaults.adapter = async (config: any) => {
  const path = toPath(config.url)
  const method = String(config.method || 'GET').toUpperCase()
  const body = typeof config.data === 'string' ? JSON.parse(config.data || '{}') : config.data || {}
  const appIdFromPath = Number(path.split('/').pop())

  let payload: any = ok(true)

  if (path === '/user/get/login') {
    payload = ok(STATIC_LOGIN_USER)
  } else if (path === '/user/login' && method === 'POST') {
    payload = ok(STATIC_LOGIN_USER)
  } else if (path === '/user/logout' && method === 'POST') {
    payload = ok(true)
  } else if (path === '/user/register' && method === 'POST') {
    payload = ok(10003)
  } else if (path === '/user/email/send' && method === 'POST') {
    payload = ok(true, '验证码已发送（静态）')
  } else if (path === '/user/reset-password' && method === 'POST') {
    payload = ok(true, '重置成功（静态）')
  } else if (path === '/user/list/page/vo' && method === 'POST') {
    payload = ok(pageResult(STATIC_USERS, body?.pageNum || 1, body?.pageSize || 10))
  } else if (path === '/user/delete' && method === 'POST') {
    payload = ok(true)
  } else if (path === '/user/profile' && method === 'GET') {
    payload = ok({
      user: STATIC_USERS[0],
      statistics: {
        appCount: 12,
        generateCount: 128,
        joinDays: 45,
        lastActiveTime: '2026-04-07T09:30:00.000Z',
      },
    })
  } else if (path === '/user/profile/update' && method === 'POST') {
    payload = ok(true)
  } else if (path === '/user/apps' && method === 'POST') {
    payload = ok(pageResult(STATIC_APPS, body?.pageNum || 1, body?.pageSize || 10))
  } else if (path === '/app/add' && method === 'POST') {
    payload = ok(20001)
  } else if (path === '/app/get/vo' && method === 'GET') {
    const paramsId = Number(config.params?.id || 20001)
    const app = STATIC_APPS.find((item) => item.id === paramsId) || STATIC_APPS[0]
    payload = ok({ ...app, versionNum: 3 })
  } else if (path === '/app/my/list/page/vo' && method === 'POST') {
    payload = ok(pageResult(STATIC_APPS, body?.pageNum || 1, body?.pageSize || 10))
  } else if (path === '/app/good/list/page/vo' && method === 'POST') {
    payload = ok(pageResult(STATIC_APPS.filter((item) => item.priority === 99), body?.pageNum || 1, body?.pageSize || 10))
  } else if (path === '/app/admin/list/page/vo' && method === 'POST') {
    payload = ok(pageResult(STATIC_APPS, body?.pageNum || 1, body?.pageSize || 10))
  } else if (path === '/app/admin/update' && method === 'POST') {
    payload = ok(true)
  } else if (path === '/app/admin/delete' && method === 'POST') {
    payload = ok(true)
  } else if (path === '/app/update' && method === 'POST') {
    payload = ok(true)
  } else if (path === '/app/delete' && method === 'POST') {
    payload = ok(true)
  } else if (path === '/app/deploy' && method === 'POST') {
    payload = ok('https://example.com/static-preview')
  } else if (path.startsWith('/app/version/list/') && method === 'GET') {
    const filtered = Number.isFinite(appIdFromPath)
      ? STATIC_VERSIONS.filter((item) => item.appId === appIdFromPath)
      : STATIC_VERSIONS
    payload = ok(filtered.length > 0 ? filtered : STATIC_VERSIONS)
  } else if (path === '/app/version/rollback' && method === 'POST') {
    payload = ok(true)
  } else if (path === '/chatHistory/admin/list/page/vo' && method === 'POST') {
    payload = ok(pageResult(STATIC_CHAT_HISTORY, body?.pageNum || 1, body?.pageSize || 10))
  } else if (path.startsWith('/chatHistory/app/') && method === 'GET') {
    payload = ok(pageResult(STATIC_CHAT_HISTORY, 1, Number(config.params?.pageSize || 10)))
  } else if (path === '/points/current' && method === 'GET') {
    payload = ok({ availablePoints: 888 })
  } else if (path === '/points/overview' && method === 'GET') {
    payload = ok({ availablePoints: 888, totalEarned: 1260, totalConsumed: 372 })
  } else if (path === '/points/records' && method === 'GET') {
    payload = ok([
      {
        id: 50001,
        userId: 10001,
        points: 20,
        balance: 888,
        type: 'SIGN_IN',
        status: 'SUCCESS',
        reason: '每日签到',
        createTime: '2026-04-07T08:00:00.000Z',
      },
      {
        id: 50002,
        userId: 10001,
        points: -40,
        balance: 868,
        type: 'CONSUME',
        status: 'SUCCESS',
        reason: '生成应用消耗',
        createTime: '2026-04-06T10:00:00.000Z',
      },
    ])
  } else if (path === '/signin/status' && method === 'GET') {
    payload = ok({
      hasSignedInToday: false,
      continuousDays: 6,
      signedDates: ['2026-04-01', '2026-04-02', '2026-04-03', '2026-04-04', '2026-04-05', '2026-04-06'],
      todayPoints: 20,
    })
  } else if (path === '/signin/daily' && method === 'POST') {
    payload = ok({ points: 20 })
  } else if (path === '/invite/code' && method === 'GET') {
    payload = ok({ inviteCode: 'DEMO2026' })
  } else if (path === '/invite/records' && method === 'GET') {
    payload = ok([
      {
        id: 60001,
        inviterId: 10001,
        inviteeId: 10002,
        inviteCode: 'DEMO2026',
        status: 'SUCCESS',
        inviterPoints: 30,
        inviteePoints: 20,
        createTime: '2026-04-05T09:00:00.000Z',
        registerTime: '2026-04-05T09:05:00.000Z',
        rewardTime: '2026-04-05T09:10:00.000Z',
      },
    ])
  } else if (path === '/ai-model/list' && method === 'GET') {
    payload = ok([
      {
        id: 1,
        modelKey: 'deepseek-chat',
        modelName: 'DeepSeek Chat',
        provider: 'iflow',
        tier: 'MEDIUM',
        pointsPerKToken: 1,
        qualityScore: 1.2,
        sortOrder: 1,
      },
      {
        id: 2,
        modelKey: 'qwen/qwen3.5-122b-a10b',
        modelName: 'Qwen 3.5 122B',
        provider: 'iflow',
        tier: 'HARD',
        pointsPerKToken: 2,
        qualityScore: 1.6,
        sortOrder: 2,
      },
      {
        id: 3,
        modelKey: 'pro/moonshotai/kimi-k2.5',
        modelName: 'Kimi K2.5',
        provider: 'iflow',
        tier: 'EXPERT',
        pointsPerKToken: 3,
        qualityScore: 2.0,
        sortOrder: 3,
      },
    ])
  } else if (path.startsWith('/code/list/') && method === 'GET') {
    payload = ok({ files: STATIC_CODE_FILES })
  } else if (path.startsWith('/code/file/') && method === 'GET') {
    const filePath = String(config.params?.filePath || '/src/App.vue')
    payload = ok({
      filePath,
      content: STATIC_CODE_CONTENT_MAP[filePath] || '// static file content',
    })
  } else if (path === '/app/chat/stop' && method === 'POST') {
    payload = ok(true)
  } else {
    payload = ok(null, `静态数据已兜底: ${method} ${path}`)
  }

  return {
    data: payload,
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
  }
}
// 静态数据填充：结束

// 全局请求拦截器
myAxios.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    return config
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error)
  },
)

// 全局响应拦截器
myAxios.interceptors.response.use(
  function (response) {
    const { data } = response
    // 未登录
    if (data.code === 40100) {
      // 不是获取用户信息的请求，并且用户目前不是已经在用户登录页面，则跳转到登录页面
      if (
        !response.request.responseURL.includes('user/get/login') &&
        !window.location.pathname.includes('/user/login')
      ) {
        message.warning('请先登录')
        window.location.href = `/user/login?redirect=${window.location.href}`
      }
    }
    return response
  },
  function (error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    return Promise.reject(error)
  },
)

export default myAxios
