import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import Antd, { message } from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'

// 导入 Lovable 深色主题样式
import '@/styles/lovable-theme.css'

import '@/access'

// 静态数据填充：开始（拦截 fetch / EventSource，避免依赖后端）
const originalFetch = window.fetch.bind(window)

window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const rawUrl = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url
  const pathname = (() => {
    try {
      return new URL(rawUrl, window.location.origin).pathname
    } catch (error) {
      return rawUrl
    }
  })()

  if (pathname.startsWith('/app/download/')) {
    const zipContent = 'This is a static demo zip content.'
    const blob = new Blob([zipContent], { type: 'application/zip' })
    return new Response(blob, {
      status: 200,
      headers: {
        'Content-Disposition': 'attachment; filename="static-demo-app.zip"',
      },
    })
  }

  return originalFetch(input, init)
}

class StaticEventSource {
  static CONNECTING = 0
  static OPEN = 1
  static CLOSED = 2

  readyState = StaticEventSource.CONNECTING
  url: string
  withCredentials: boolean
  onopen: ((this: EventSource, ev: Event) => any) | null = null
  onmessage: ((this: EventSource, ev: MessageEvent) => any) | null = null
  onerror: ((this: EventSource, ev: Event) => any) | null = null
  private listeners = new Map<string, Set<(event: Event) => void>>()
  private timers: number[] = []

  constructor(url: string, init?: EventSourceInit) {
    this.url = url
    this.withCredentials = !!init?.withCredentials
    this.bootstrap()
  }

  private bootstrap() {
    if (!this.url.includes('/app/chat/gen/code')) {
      this.readyState = StaticEventSource.CLOSED
      return
    }

    this.timers.push(
      window.setTimeout(() => {
        this.readyState = StaticEventSource.OPEN
        const openEvent = new Event('open')
        this.onopen?.call(this as unknown as EventSource, openEvent)
        this.dispatch('open', openEvent)
      }, 80),
    )

    const chunks = [
      '好的，我来帮你更新页面结构。\n',
      '已生成首页与导航栏，正在补充卡片列表。\n',
      '全部静态演示内容已准备完成，可在右侧查看代码预览。\n',
    ]

    chunks.forEach((chunk, index) => {
      this.timers.push(
        window.setTimeout(() => {
          if (this.readyState !== StaticEventSource.OPEN) return
          const event = new MessageEvent('message', {
            data: JSON.stringify({ d: chunk }),
          })
          this.onmessage?.call(this as unknown as EventSource, event)
          this.dispatch('message', event)

          if (index === chunks.length - 1) {
            const doneEvent = new Event('done')
            this.dispatch('done', doneEvent)
            this.close()
          }
        }, 180 + index * 220),
      )
    })
  }

  addEventListener(type: string, listener: EventListenerOrEventListenerObject) {
    const fn =
      typeof listener === 'function'
        ? listener
        : (event: Event) => listener.handleEvent(event)
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set())
    }
    this.listeners.get(type)?.add(fn)
  }

  removeEventListener(type: string, listener: EventListenerOrEventListenerObject) {
    const fn =
      typeof listener === 'function'
        ? listener
        : (event: Event) => listener.handleEvent(event)
    this.listeners.get(type)?.delete(fn)
  }

  close() {
    this.readyState = StaticEventSource.CLOSED
    this.timers.forEach((timer) => window.clearTimeout(timer))
    this.timers = []
  }

  private dispatch(type: string, event: Event) {
    this.listeners.get(type)?.forEach((listener) => listener(event))
  }
}

// @ts-ignore
window.EventSource = StaticEventSource
// 静态数据填充：结束

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Antd)

// 配置 message 组件挂载到 body,确保不被其他元素遮挡
message.config({
  getContainer: () => document.body,
  top: '24px',
  maxCount: 3
})

app.mount('#app')
