# 毕业设计论文方案生成系统 · 论文查重系统 · 一键排版参考稿 · 学术支持

> 研枢网（Nexus Scholar）**界面演示外壳**：说清课题，走一遍从技术路线到查重排版的流程外观。
> 本仓库只展示界面，真实能力见官网 paperseed.cn。

[![static site](https://img.shields.io/badge/frontend-vanilla%20JS-4b5563?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen?style=flat-square)](./package.json)
[![license](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](./LICENSE)

**[👉 进入官网 paperseed.cn](https://paperseed.cn/?utm_source=github&utm_medium=readme)**

<p align="center">
  <img src="./assets/qr-paperseed.svg" alt="扫码访问 paperseed.cn" width="180" />
  <br />
  <sub>扫码访问官网 · 查看真实产品能力</sub>
</p>

---

## 这是什么

一个**只有皮的仓库**：展示产品界面与交互流程长什么样，仅此而已。

- ✅ 一个能跑的界面：输入课题 → 看执行步骤逐个点亮 → 看交付物卡片
- ✅ 纯前端、零依赖、零构建，双击 `index.html` 即可打开
- ❌ **没有接口**：全仓库没有一处网络请求
- ❌ **没有算法**：所谓"生成"只是把写死的文案按节奏显示出来
- ❌ **没有核心代码**：没有模型、提示词、服务端逻辑、数据库
- ❌ **没有真实数据**：所有内容来自 `mock/data.js`，是示例文本

## 演示流程

1. 打开页面，点一个示例课题（或自行输入课题名称）
2. 点「开始演示」——步骤条会按节奏逐个点亮
3. 演示结束后出现交付物卡片（**全部是示例，不是真实文件**）
4. 页面底部扫码或点链接，前往官网查看真实能力

> 页面里的执行流、状态文案、交付物卡片，全部写死在 [`mock/data.js`](./mock/data.js)。

## 运行

零依赖，任选一种：

```bash
# 方式一：Node
npm start          # 打开 http://localhost:3000

# 方式二：Python
python -m http.server 3000

# 方式三：直接双击 index.html
```

也可以部署到 GitHub Pages 作为在线演示。

## 目录结构

```
.
├── index.html           界面结构
├── styles.css           样式
├── app.js               演示交互（定时器动画，无网络请求）
├── mock/data.js         全部演示文案（写死的示例）
├── server.js            本地预览用的静态服务器（非业务接口）
├── assets/
│   └── qr-paperseed.svg 引流二维码
├── package.json
├── LICENSE
└── README.md
```

## 为什么开源这个外壳

这是产品的界面演示层。我们把它单独放出来，方便：

- 直观看到"从课题到交付物"的产品流程长什么样
- 作为纯前端静态页面的参考实现（零依赖、零构建）
- 想体验真实能力的人，通过页面里的二维码 / 链接前往官网

**这里没有你要找的核心实现**——算法、提示词、接口、服务端都不在这个仓库里，也不会在。

## 官网

- 网址：<https://paperseed.cn>
- 扫码：见页面顶部二维码

## 免责声明

本仓库及页面内容由**人工智能生成合成**，仅用于产品界面展示。研枢网输出的一切文字、图表、方案均为
**参考稿**，仅作学术支持之用；研究数据、实验结论与最终成果须由使用者本人独立完成并负责。
本站不承诺任何查重率或检测结果，亦不提供任何规避学术检测的服务。
