import { viteBundler } from '@vuepress/bundler-vite';
import { defineUserConfig } from 'vuepress';
import { plumeTheme } from 'vuepress-theme-plume';
import { googleAnalyticsPlugin } from '@vuepress/plugin-google-analytics';

// 访问根路径 `/` 时，按「手动选择 > 浏览器语言」决定是否跳转到英文首页；
// 浏览器语言列表中只要包含中文就留在中文首页。
// 内联在 head 中，在页面渲染前执行以避免闪烁；跳过爬虫，以免影响中文首页收录。
// `preferred-locale` 由 client.ts 在用户切换语言时写入。
const localeRedirectScript = `(function () {
  if (location.pathname !== '/') return;
  if (/bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent)) return;
  var locale = null;
  try { locale = localStorage.getItem('preferred-locale'); } catch (e) {}
  if (!locale) locale = /(^|,)zh\\b/i.test(navigator.languages || navigator.language || 'zh') ? 'zh' : 'en';
  if (locale === 'en') location.replace('/en/' + location.search + location.hash);
})();`;

export default defineUserConfig({
  base: '/',
  lang: 'zh-CN',
  locales: {
    '/': {
      title: '异想之旅のBlog',
      lang: 'zh-CN',
      description: '欢迎来到异想之旅的新家！',
    },
    '/en/': {
      title: '异想之旅のBlog',
      lang: 'en-US',
      description: "Welcome to YXZL's new place!",
    },
  },

  head: [
    ['script', {}, localeRedirectScript],
    ['link', { rel: 'icon', href: '/favicon.ico', type: 'image/x-icon' }],
  ],

  bundler: viteBundler({
    viteOptions: {
      plugins: [
        {
          name: 'docsearch-no-ssr-placeholder',
          enforce: 'pre',
          transform(code, id) {
            if (
              !id.endsWith('/@vuepress/plugin-docsearch/lib/client/index.js')
            ) {
              return null;
            }

            return code.replace(
              'innerHTML:J(s.value.translations?.button)',
              'innerHTML:__VUEPRESS_SSR__?"":J(s.value.translations?.button)'
            );
          },
        },
      ],
    },
  }),
  shouldPrefetch: false,

  theme: plumeTheme({
    hostname: 'https://yxzl.dev',
    linkPreview: true,

    docsRepo: 'yxzlwz/blog',
    docsDir: 'docs',
    docsBranch: 'main',

    editLink: true,
    lastUpdated: { formatOptions: { dateStyle: 'short', timeStyle: 'short' } },
    contributors: false,
    changelog: false,

    cache: 'filesystem',

    autoFrontmatter: {
      permalink: true,
      createTime: true,
      title: true,
    },

    search: {
      provider: 'algolia',
      appId: '6T04KIYWWA',
      apiKey: 'bf499ff2ef33bee13e00afc00af7dd93',
      indices: ['blog-crawler'],
    },

    /**
     * Shiki 代码高亮
     * @see https://theme-plume.vuejs.press/config/plugins/code-highlight/
     */
    // codeHighlighter: {
    //   twoslash: true, // 启用 twoslash
    //   whitespace: true, // 启用 空格/Tab 高亮
    //   lineNumbers: true, // 启用行号
    // },

    readingTime: false,

    markdown: {
      abbr: true, // 启用 abbr 语法  *[label]: content
      annotation: true, // 启用 annotation 语法  [+label]: content
      pdf: true, // 启用 PDF 嵌入 @[pdf](/xxx.pdf)
      caniuse: true, // 启用 caniuse 语法  @[caniuse](feature_name)
      plot: true, // 启用隐秘文本语法 !!xxxx!!
      collapse: true,
      bilibili: true, // 启用嵌入 bilibili视频 语法 @[bilibili](bid)
      youtube: true, // 启用嵌入 youtube视频 语法 @[youtube](video_id)
      // artPlayer: true, // 启用嵌入 artPlayer 本地视频 语法 @[artPlayer](url)
      audioReader: true, // 启用嵌入音频朗读功能 语法 @[audioReader](url)
      icon: { provider: 'iconify' }, // 启用内置图标语法  ::icon-name::
      table: true, // 启用表格增强容器语法 ::: table
      replit: true, // 启用嵌入 replit 语法 @[replit](user/repl-name)
      codeSandbox: true, // 启用嵌入 codeSandbox 语法 @[codeSandbox](id)
      jsfiddle: true, // 启用嵌入 jsfiddle 语法 @[jsfiddle](user/id)
      npmTo: true, // 启用 npm-to 容器  ::: npm-to
      demo: true, // 启用 demo 容器  ::: demo
      mark: 'lazy',
      repl: {
        // 启用 代码演示容器
        python: true,
      },
      math: {
        type: 'katex',
      },
      // chartjs: true, // 启用 chart.js
      // echarts: true, // 启用 ECharts
      // mermaid: true, // 启用 mermaid
      // flowchart: true, // 启用 flowchart
      image: {
        figure: true, // 启用 figure
        lazyload: true, // 启用图片懒加载
        mark: true, // 启用图片标记
        size: true, // 启用图片大小
      },
      imageSize: 'local', // 启用 自动填充 图片宽高属性，避免页面抖动
    },

    comment: {
      provider: 'Giscus',
      comment: true,
      repo: 'yxzlwz/blog',
      repoId: 'R_kgDOJq1RYg',
      category: 'Announcements',
      categoryId: 'DIC_kwDOJq1RYs4CW7t8',
      mapping: 'pathname',
      reactionsEnabled: true,
      inputPosition: 'top',
    },

    plugins: {
      seo: {
        hostname: 'https://yxzl.dev',
        canonical: 'https://yxzl.dev',
        author: { name: '异想之旅', url: 'https://yxzl.dev/about/' },
        fallBackImage: 'https://yxzl.dev/head.png',
      },
    },
  }),
  plugins: [
    googleAnalyticsPlugin({
      id: 'G-0K74FLPKWM',
    }),
  ],
});
