# Regional Solutions Swiper

> 基于 **Swiper + HTML + CSS + JavaScript** 实现的响应式「区域市场解决方案」展示组件。  
> 当前版本：**v1.0.0**

这是一套适用于企业官网、产品官网和解决方案页面的区域市场展示模块。项目采用「左侧场景图 + 右侧文字信息」的大卡片结构，桌面端一次完整展示一个 Region，移动端自动切换为图上文下，并支持左右导航、键盘操作、手机触摸滑动、3D Preview 与二维码交互。

项目重点不是复杂动画，而是以较少代码实现一个 **易理解、易维护、易扩展、适合长期复用** 的企业官网组件。

## 核心特点

- 页面最大内容宽度：`1290px`
- Desktop：左图右文，约 `50% : 50%`
- Region 图片建议：`900 × 600px / 3:2`
- Mobile：图片在上、文字在下
- 一次完整展示一个 Region
- 单 Region 时自动隐藏导航和计数器
- 2～6 个 Region 时自动恢复 Swiper 导航
- 支持箭头、键盘和 Touch Swipe
- 不自动播放
- 不无限循环
- 每个 Region 可独立配置图片、Solution URL、3D URL 和 QR Code
- 3D 按钮位于图片右下角
- Desktop Hover / Focus 显示 `120 × 120px` 二维码
- Mobile 不显示二维码，直接进入 3D 页面
- CSS、JavaScript、Images 完全分离
- 组件样式限制在 `#regional-solutions-swiper` 作用域内
- 支持 `prefers-reduced-motion`

## 文件结构

```text
regional-solutions-swiper/
├─ index.html
├─ README.md
├─ css/
│  └─ style.css
├─ js/
│  └─ app.js
└─ images/
   ├─ region-north-america.svg
   ├─ region-europe.svg
   ├─ region-middle-east.svg
   ├─ region-southeast-asia.svg
   ├─ vr720.png
   └─ qr-fluted-wall-panel-veneer.png
```

## 技术栈

- HTML5
- CSS3
- Vanilla JavaScript
- Swiper
- CSS Grid / Flexbox
- Responsive Media Query
- CSS Variables
- ARIA / Keyboard / Reduced Motion

当前页面通过 CDN 加载 Swiper，项目自身代码分别维护在：

```text
css/style.css
js/app.js
```

后期如需完全离线部署，也可以将 Swiper 文件下载到本地后改为本地路径引用。

## Region 扩展方式

每个 `.swiper-slide` 就是一个独立 Region。

新增区域时，只需要复制一份 Slide，并修改：

1. Region 场景图片
2. Region 名称
3. Region 编号
4. 标题与描述
5. `View Solution` 链接
6. 3D Preview URL
7. 对应二维码

无需修改核心 Swiper JavaScript。

当只有一个 Region 时，脚本会自动隐藏：

- 左右导航
- 当前页计数器
- 导航区域空白

以后增加第二个 Region 后会自动重新显示。

## Swiper 设计原则

当前配置刻意保持简单：

- `slidesPerView: 1`
- `spaceBetween: 0`
- `loop: false`
- `watchOverflow: true`
- Keyboard Navigation
- Navigation
- A11y

没有加入 autoplay、无限循环或复杂的 Coverflow / Cube / Cards 动画。

原因是这里展示的是需要用户阅读的「区域解决方案」，而不是广告 Banner。一次只突出一个 Region，更有利于图片、标题、描述和 CTA 的完整表达。

## 3D 与二维码

桌面端：

```text
Hover / Focus 3D
        ↓
显示 120 × 120 QR Code

Click 3D
        ↓
进入对应 3D Preview
```

移动端：

```text
Tap 3D
        ↓
直接进入 3D Preview
```

建议正式项目中每个 Region 使用独立二维码，例如：

```text
qr-north-america.png
qr-europe.png
qr-middle-east.png
qr-southeast-asia.png
```

## 响应式

Desktop：

```text
┌─────────────────┬─────────────────┐
│                 │                 │
│   Scene Image   │   Region Info   │
│                 │                 │
│             3D  │                 │
└─────────────────┴─────────────────┘
```

Mobile：

```text
┌─────────────────────────┐
│       Scene Image       │
│                    3D   │
├─────────────────────────┤
│ Region / Number         │
│ Title                   │
│ Description             │
│ View Solution           │
└─────────────────────────┘
```

这种方式没有强行把 Desktop 布局复制到手机端，触屏浏览会更加自然。

## 图片规范

推荐 Region 图片：

```text
900 × 600px
3:2
```

生产环境可使用：

- WebP
- AVIF
- 高质量 JPG

建议所有区域保持统一比例、接近的构图和视觉质量。

## WordPress 集成

组件可以直接嵌入 WordPress 页面或主题模板：

```text
HTML → 页面模板 / HTML Widget
CSS  → 主题 CSS 或独立文件
JS   → 主题 JS 或页面底部
```

如果现有网站已经加载 Swiper，建议直接复用当前 Swiper，避免重复加载不同版本。

## 可学习知识点

### HTML

- Semantic HTML
- Section / Article
- ARIA
- External Link Security

### CSS

- Grid
- Flexbox
- `aspect-ratio`
- `object-fit`
- CSS Variables
- Responsive Media Query
- Tooltip 定位
- Hover / Focus
- `backdrop-filter`
- CSS 作用域
- `prefers-reduced-motion`

### JavaScript

- DOM 查询
- NodeList 数量判断
- `hidden` 状态控制
- Swiper 初始化
- Swiper Events
- 动态计数器

### Swiper

- `slidesPerView`
- `spaceBetween`
- `speed`
- `watchOverflow`
- Navigation
- Keyboard
- A11y
- `slideChange`
- Touch Swipe

## v1.0.0

首个正式版本，已经完成：

- Regional Solutions Swiper 核心布局
- 1290px 最大宽度
- Desktop 左图右文
- Mobile 图上文下
- 900×600 / 3:2 图片体系
- 多 Region 示例
- 左右导航
- 当前页 / 总页数
- 单 Region 自动隐藏导航
- Touch Swipe
- Keyboard Navigation
- 3D Preview
- Desktop QR Hover / Focus
- QR 固定 120×120px
- CSS / JS / Images 分离
- CSS 作用域隔离
- Reduced Motion 支持

## 后期扩展

可根据实际业务继续加入：

- 真实 Region 场景图片
- 独立 Region QR Code
- 实际 3D Preview URL
- Regional Solution 详情页
- 最多 6 个区域市场
- Swiper 本地化
- 图片懒加载
- 多语言

不建议为了增加功能而加入：

- 自动播放
- 无限循环
- 复杂 Swiper 3D Effect
- 大量动画库
- 多层 JavaScript 配置系统

## 设计原则

> **内容优先于动画。**  
> **移动端体验优先于强行保持桌面效果。**  
> **HTML 负责内容，CSS 负责视觉，JavaScript 只处理必要交互。**  
> **新增 Region 尽量只修改 HTML 内容，不修改核心脚本。**  
> **保持组件简单，使半年或一年后仍然容易理解和维护。**