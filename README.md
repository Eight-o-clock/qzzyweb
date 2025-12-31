# 🌿 清蒸煮鱼的AI作品集

一个采用**自然风格**设计的个人AI作品集网站，展示AI视频、游戏和应用作品。

## ✨ 特色功能

### 🎨 设计风格
- **自然主题**：采用绿色系配色，营造清新自然的氛围
- **动态背景**：使用 Vanta.js 实现飞鸟动画效果
- **植物元素**：四叶草装饰、植物缠绕文字、叶子生长动画
- **响应式设计**：完美适配手机、平板和桌面设备

### 🎭 交互效果
- ✅ 卡片悬停时植物生长动画
- ✅ 3D倾斜效果（仅桌面端）
- ✅ 滚动淡入动画
- ✅ 四叶草飘动装饰
- ✅ 头像周围旋转的叶子环
- ✅ 平滑滚动体验

### 🚀 技术栈
- **HTML5** - 结构化内容
- **CSS3** - 自然风格样式和动画
- **JavaScript (ES6+)** - 交互逻辑
- **Vanta.js + Three.js** - 3D飞鸟背景
- **响应式网格布局** - 适配所有设备

## 📁 项目结构

```
claude/
├── index.html          # 主页面
├── style.css           # 样式文件（自然风格）
├── script.js           # JavaScript 交互逻辑
├── package.json        # 项目配置
├── vercel.json         # Vercel 部署配置
├── avatar.jpg          # 头像图片（需要添加）
└── README.md           # 项目说明
```

## 🎯 快速开始

### 1. 准备头像图片

**重要**：请将你的头像图片命名为 `avatar.jpg` 并放在项目根目录。

建议：
- 图片尺寸：至少 300x300 像素
- 格式：JPG 或 PNG
- 如果使用 PNG，请将 `index.html` 中的 `avatar.jpg` 改为 `avatar.png`

### 2. 本地预览

```bash
# 如果还没有安装 http-server，先安装
npm install

# 启动本地开发服务器
npm run dev

# 或者使用
npm start
```

浏览器会自动打开 http://localhost:8000

### 3. 部署到 Vercel

#### 方法一：通过 Vercel CLI（推荐）

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录 Vercel
vercel login

# 部署
vercel
```

#### 方法二：通过 Vercel 网站

1. 访问 [vercel.com](https://vercel.com)
2. 登录并点击 "New Project"
3. 导入你的 Git 仓库（GitHub/GitLab/Bitbucket）
4. Vercel 会自动检测配置并部署

#### 方法三：直接上传文件

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "New Project"
3. 选择 "Import Third-Party Git Repository"
4. 或者直接拖拽项目文件夹到 Vercel 网站

## 📝 自定义内容

### 修改个人信息

编辑 `index.html`：

```html
<!-- 修改标题 -->
<h1 class="nature-title">
    <span class="leaf-left">🌿</span>
    你的名字的AI作品集
    <span class="leaf-right">🌿</span>
</h1>

<!-- 修改副标题 -->
<p class="subtitle">你的口号 🌱</p>

<!-- 修改联系方式 -->
<span>小红书：@你的账号</span>
<a href="mailto:你的邮箱">你的邮箱</a>
```

### 添加或修改作品

在 `index.html` 中找到对应的部分：

```html
<!-- 添加视频 -->
<div class="video-card">
    <div class="video-wrapper">
        <iframe src="你的YouTube视频嵌入链接" ...></iframe>
    </div>
    <div class="plant-decoration plant-1">🌱</div>
</div>

<!-- 添加游戏或应用 -->
<a href="你的作品链接" target="_blank" class="work-card">
    <div class="leaf-corner top-left">🍃</div>
    <div class="leaf-corner bottom-right">🌱</div>
    <div class="card-content">
        <div class="card-icon">📱</div>
        <h3>作品名称</h3>
        <p>作品描述</p>
        <span class="card-link">立即体验 →</span>
    </div>
</a>
```

### 调整颜色主题

编辑 `style.css` 中的颜色变量：

```css
:root {
    --primary-green: #66bb6a;      /* 主绿色 */
    --secondary-green: #43a047;    /* 次要绿色 */
    --light-green: #81c784;        /* 浅绿色 */
    --mint: #98d8c8;               /* 薄荷色 */
    /* 根据需要修改这些颜色 */
}
```

## 🎨 样式说明

### 配色方案
- **主色调**：自然绿色系 (#66bb6a, #43a047, #81c784)
- **背景**：深森林绿渐变 (#1a3a2e → #0d1f1a)
- **强调色**：薄荷绿 (#98d8c8)
- **文字**：白色 + 半透明白色

### 动画效果
- **飘动的四叶草**：20秒循环，旋转+浮动
- **标题植物**：3秒摆动动画
- **卡片悬停**：植物生长 + 抬升效果
- **头像光环**：30秒旋转的虚线环

## ⚠️ 注意事项

### YouTube 视频访问
- YouTube 在中国大陆可能无法访问
- 建议为国内用户提供备用视频平台（如 B站）
- 或在页面添加访问提示

### 豆包链接时效性
- 豆包分享链接可能有时效性
- 建议定期检查链接是否有效
- 考虑将作品迁移到更稳定的托管平台

### 移动端性能
- 网站已针对移动端优化
- 在移动设备上会自动：
  - 降低 Vanta.js 飞鸟数量
  - 禁用 3D 倾斜效果
  - 简化某些动画

### 浏览器兼容性
- ✅ Chrome/Edge（推荐）
- ✅ Firefox
- ✅ Safari
- ⚠️ IE 11（部分功能不支持）

## 📱 响应式断点

```css
/* 平板 */
@media (max-width: 768px) { ... }

/* 手机 */
@media (max-width: 480px) { ... }
```

## 🔧 故障排除

### 问题：Vanta.js 背景不显示
**解决方案**：
1. 检查浏览器控制台是否有错误
2. 确保网络可以访问 CDN（Three.js 和 Vanta.js）
3. 刷新页面重新加载资源

### 问题：头像显示为占位符
**解决方案**：
1. 确保 `avatar.jpg` 文件存在于项目根目录
2. 检查文件名大小写是否匹配
3. 确保图片格式正确（JPG/PNG）

### 问题：视频无法播放
**解决方案**：
1. 检查 YouTube 视频 ID 是否正确
2. 确认网络可以访问 YouTube
3. 检查浏览器控制台错误信息

### 问题：Vercel 部署后页面空白
**解决方案**：
1. 检查 Vercel 部署日志
2. 确保所有文件都已上传
3. 检查 `vercel.json` 配置是否正确

## 📊 性能优化

已实施的优化：
- ✅ 响应式图片加载
- ✅ CSS 动画使用 GPU 加速
- ✅ 移动端性能降级
- ✅ Intersection Observer 懒加载
- ✅ 防抖处理窗口调整

## 🌟 未来改进建议

- [ ] 添加深色/浅色模式切换
- [ ] 集成评论系统
- [ ] 添加作品筛选功能
- [ ] 支持多语言（中/英）
- [ ] 添加访问统计
- [ ] SEO 优化
- [ ] PWA 支持

## 📞 联系方式

- 📧 邮箱：samanthawong0323@outlook.com
- 📱 小红书：@清蒸煮鱼

## 📄 许可证

Apache License 2.0 - 自由使用和修改

---

**🌿 探索未知，用AI创造无限可能！**
