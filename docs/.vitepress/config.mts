import { defineConfig } from 'vitepress'
import { getBreezePing } from './breeze-ping.mts'

const basePath = process.env.WIKI_BASE?.replace(/\/+$/, '') || ''

export default defineConfig({
  lang: 'zh-CN',
  title: 'Breeze Wiki',
  description: 'Breeze 我的世界服务器的新手入门和自定义玩法指南',
  base: `${basePath}/`,
  vite: {
    plugins: [
      {
        name: 'breeze-ping',
        configureServer(server) {
          server.middlewares.use(`${basePath}/api/breeze-ping`, async (request, response, next) => {
            if (request.method !== 'GET') return next()
            const latencyMs = await getBreezePing()
            response.setHeader('Content-Type', 'application/json')
            response.end(JSON.stringify({ latencyMs }))
          })
        },
      },
    ],
  },
  themeConfig: {
    nav: [
      { text: '新手入门', link: '/guide/getting-started' },
      { text: '服务器规则', link: '/guide/server-rules' },
      { text: '自定义玩法', link: '/gameplay/schematic-cannon' },
      { text: '模组', link: '/mods/' },
      { text: '数据包', link: '/datapacks/' },
    ],
    sidebar: {
      '/mods/': [
        { text: '服务器模组', link: '/mods/' },
        {
          text: '玩法与建造',
          collapsed: false,
          items: [
            { text: 'Carpet Org Addition', link: '/mods/carpet-org-addition' },
            { text: 'Fabric Carpet', link: '/mods/fabric-carpet' },
            { text: 'ExcellentClaims Fabric', link: '/mods/excellent-claims' },
            { text: '原理图大炮', link: '/mods/schematic-cannon' },
            { text: 'MC Music Server', link: '/mods/mcmusic' },
            { text: 'Servux', link: '/mods/servux' },
            { text: 'Syncmatica', link: '/mods/syncmatica' },
          ],
        },
        {
          text: '管理与保护',
          collapsed: false,
          items: [
            { text: 'BreezeGreet', link: '/mods/breezegreet' },
            { text: 'Initial Spawn', link: '/mods/initial-spawn' },
            { text: 'EasyAuth', link: '/mods/easyauth' },
            { text: 'Essential Commands', link: '/mods/essential-commands' },
            { text: 'GrimAC', link: '/mods/grimac' },
            { text: 'Ledger', link: '/mods/ledger' },
            { text: 'LuckPerms', link: '/mods/luckperms' },
          ],
        },
        {
          text: '性能与诊断',
          collapsed: false,
          items: [
            { text: 'Chunky', link: '/mods/chunky' },
            { text: 'FerriteCore', link: '/mods/ferritecore' },
            { text: 'Krypton', link: '/mods/krypton' },
            { text: 'Lithium', link: '/mods/lithium' },
            { text: 'spark', link: '/mods/spark' },
            { text: 'TabTPS', link: '/mods/tabtps' },
          ],
        },
        {
          text: '跨版本与网络',
          collapsed: false,
          items: [
            { text: 'Proxy Protocol Support', link: '/mods/proxy-protocol-support' },
            { text: 'ViaFabric', link: '/mods/viafabric' },
            { text: 'ViaVersion', link: '/mods/viaversion' },
            { text: 'ViaBackwards', link: '/mods/viabackwards' },
          ],
        },
        {
          text: '前置与运行库',
          collapsed: false,
          items: [
            { text: 'EC Core', link: '/mods/ec-core' },
            { text: 'Fabric API', link: '/mods/fabric-api' },
            { text: 'Fabric Language Kotlin', link: '/mods/fabric-language-kotlin' },
          ],
        },
      ],
      '/datapacks/': [
        { text: '服务器数据包', link: '/datapacks/' },
        {
          text: '成就',
          collapsed: false,
          items: [
            { text: 'BlazeandCave’s Advancements Pack', link: '/datapacks/blazeandcaves-advancements' },
          ],
        },
        {
          text: '地形与结构',
          collapsed: false,
          items: [
            { text: 'Dungeons and Taverns', link: '/datapacks/dungeons-and-taverns' },
            { text: 'Incendium Legacy', link: '/datapacks/incendium' },
            { text: 'Nullscape', link: '/datapacks/nullscape' },
            { text: 'Structory', link: '/datapacks/structory' },
            { text: 'Structory: Towers', link: '/datapacks/structory-towers' },
            { text: 'Terralith', link: '/datapacks/terralith' },
          ],
        },
        {
          text: '实用功能',
          collapsed: false,
          items: [
            { text: 'Dynamic Lights by CreepermeYT', link: '/datapacks/dynamic-lights' },
            { text: 'VeinMiner', link: '/datapacks/veinminer' },
          ],
        },
      ],
      '/': [
        {
          text: '新手入门',
          items: [
            { text: '加入服务器', link: '/guide/getting-started' },
            { text: '进服须知', link: '/guide/server-notice' },
            { text: '服务器规则', link: '/guide/server-rules' },
          ],
        },
        {
          text: '自定义玩法',
          items: [
            { text: '领地保护', link: '/gameplay/excellent-claims' },
            { text: '原理图大炮', link: '/gameplay/schematic-cannon' },
          ],
        },
      ],
    },
    outline: { label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    darkModeSwitchLabel: '外观',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关页面',
            resetButtonTitle: '清空搜索',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
  },
})
