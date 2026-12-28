# 知本 Design System V1 · 设计规范

> 来源：Figma 文件 `LKS0VB3nbDu6s98eD90dDW`（知本 Design System V1）  
> 最后同步：2026-07-09  

---

## 目录

**基础规范**
- [图标规范](#图标规范)
- [布局系统](#布局系统layout)
- [Brand / 主色系](#brand--主色系)
- [主题系统（Theme）](#主题系统theme)
- [功能色](#功能色)
- [Neutral / 中性灰](#neutral--中性灰)
- [语义化别名](#语义化别名)
- [字体系统](#字体系统)
- [间距系统](#间距系统spacing)
- [圆角系统](#圆角系统radius)
- [阴影变量](#阴影变量)
- [Z-index 层级系统](#z-index-层级系统)
- [动效 Token（Motion）](#动效-tokenmotion)

**组件规范**
- [按钮组件（Button）](#按钮组件button)
- [按钮组件变量使用速查](#按钮组件变量使用速查)
- [输入框组件（Input/Field）](#输入框组件inputfield)
- [下拉选择组件（Select）](#下拉选择组件select)
- [复选框组件（Checkbox）](#复选框组件checkbox)
- [单选按钮组件（Radio）](#单选按钮组件radio)
- [切换开关组件（Toggle）](#切换开关组件toggle)
- [分割线组件（Divider）](#分割线组件divider)
- [进度条组件（Progress）](#进度条组件progress)
- [Modal 弹窗](#modal-弹窗)
- [Drawer 抽屉](#drawer-抽屉)
- [Popover 气泡弹窗](#popover-气泡弹窗)
- [Tooltip 文字提示](#tooltip-文字提示)
- [标签组件（Tag）](#标签组件tag)
- [徽标组件（Badge）](#徽标组件badge)
- [面包屑组件（Breadcrumb）](#面包屑组件breadcrumb)
- [空状态组件（Empty State）](#空状态组件empty-state)
- [标签页组件（Tabs）](#标签页组件tabs)
- [页面提示组件（Alert / Banner）](#页面提示组件alert--banner)
- [通知提示组件（Toast）](#通知提示组件toast)
- [加载指示器组件（Spinner）](#加载指示器组件spinner)
- [骨架屏组件（Skeleton）](#骨架屏组件skeleton)
- [链接组件（Link）](#链接组件link)

---

## 维护规范

> 每次新增或修改组件规范时，必须同时完成以下所有动作，不得遗漏。

| 动作 | 说明 |
|------|------|
| 更新 MD 正文 | 新增或修改对应组件章节，同步更新目录 |
| 更新 HTML 预览 | 视觉组件样式与底部细则文字均须同步，不区分主次 |
| 更新 index.html | 新增组件时加入导航卡片 |
| 推送 GitHub | MD 与 HTML 一并推送，不单独推送其中之一 |

---

## 图标规范

- 所有页面涉及图标，优先选用 **IconPark** 图标库：https://iconpark.oceanengine.com/official
- 输出界面代码或设计描述时注明图标名称

---

## 布局系统（Layout）

> 参考预览文件：`设计系统/pages/foundation-layout.html`

### Layout Tokens

#### 全局

| Token | 值 | 说明 |
|-------|-----|------|
| `--layout-sidebar-width` | `220px` | 侧边栏展开宽度，速递 / 全景 / 会研共用 |
| `--layout-tabbar-height` | `52px` | Tabbar 高度（速递、全景） |
| `--layout-toolbar-height` | `52px` | 问题工具栏高度（会研），与 Tabbar 等高 |
| `--layout-bp-sidebar` | `600px` | 侧边栏自动折叠断点（视口宽度 ≤ 此值时触发） |

#### 骨架 A · 速递

| Token | 值 | 说明 |
|-------|-----|------|
| `--layout-content-max-width` | `900px` | 内容列最大宽度 |
| `--layout-content-padding-x` | `24px` | 内容列左右内边距 |

#### 骨架 B · 全景

| Token | 值 | 说明 |
|-------|-----|------|
| `--layout-detail-panel-width` | `550px` | 右侧详情面板默认宽度；向右拖缩窄，向左拖拉宽 |
| `--layout-detail-panel-min-width` | `480px` | 详情面板最小宽度（向右拖的下限） |
| `--layout-detail-panel-max-width` | `70%` | 详情面板最大宽度（向左拖的上限），相对内容模块宽度计算 |

#### 骨架 C · 会研

| Token | 值 | 说明 |
|-------|-----|------|
| `--layout-chat-content-width` | `600px` | Q&A 内容区设计宽度 |
| `--layout-chat-max-width` | `660px` | Q&A 区最大宽度 |
| `--layout-chat-min-width` | `500px` | Q&A 区最小宽度 |
| `--layout-chat-padding-left` | `60px` | Q&A 区左侧留白 |
| `--layout-literature-width` | `490px` | 文献列表面板宽度 |

---

### 骨架结构

#### 骨架 A · 速递

```
侧边栏（220px）+ 主内容区
  └── Tabbar（52px）：[汉堡按钮*] [Tab 项]
  └── 内容滚动区（max-width: 900px，padding-x: 24px）
```

> \* 汉堡按钮：侧边栏收起时出现，在 Tabbar 内部。

#### 骨架 B · 全景

```
侧边栏（220px）+ 主内容区
  └── Tabbar（52px）
        ├── 左侧（flex-shrink: 0）：地图标题 + 分隔线 + 结构 / 文献 Tab
        ├── 弹性占位（flex-grow: 1）
        └── 右侧：描述文字（空间不足时截断，极窄时隐藏）
  └── 内容区
        ├── 地图区（flex: 1，min-width: 0）
        └── 右侧详情面板（默认 550px，可拖动，范围 480px–70%）
```

> 汉堡按钮：侧边栏收起时出现，**绝对定位于主内容区左上角**（left: 20px），不在 Tabbar 内；Tabbar 内容通过动态 padding-left 避让。

#### 骨架 C · 会研

```
侧边栏（220px）+ 主内容区
  └── Toolbar（52px）：[汉堡按钮*] [问题标题] [操作按钮区]
  └── 内容区
        ├── Q&A 区（min-width: 500px）
        └── 文献列表（490px，Q&A 可用宽 < 500px 时隐藏）
```

> \* 汉堡按钮：侧边栏收起时出现，在 Toolbar 内部。

---

### 断点规则

| 断点 | 触发条件 | 行为 |
|------|----------|------|
| 侧边栏收起 | 视口宽度 ≤ 600px，或用户手动点击折叠按钮 | 侧边栏 width: 0，汉堡按钮出现（位置见各骨架说明） |
| 全景 · 地图过窄 | 地图可用宽 < 200px | 地图区显示「地图区域过窄」提示；详情面板保持固定 |
| 会研 · 文献隐藏 | Q&A 可用宽 < 500px | 文献列表面板隐藏；Toolbar 右侧出现「文献列表」切换按钮 |

---

### 侧边栏规范

#### 容器

| 属性 | 值 | 说明 |
|------|-----|------|
| 宽度 | `220px` | 固定宽，三个骨架共用，不可被内容撑宽 |
| 背景 | `Neutral-0`（#FFFFFF） | — |
| 右侧边框 | `1px solid Neutral-200` | 与主内容区分隔 |
| 折叠行为 | `width: 0; overflow: hidden` | 视口 ≤ 600px 自动触发，或用户手动收起 |

#### 各区域规格

| 区域 | 规格 | 说明 |
|------|------|------|
| Header | height: 77px，padding: 32px 24px 16px | 品牌 Logo + 折叠按钮 |
| 模块切换器 | height: 40px，padding: 4px，border-radius: 6px，**margin: 0 12px** | bg: Neutral-200 |
| 切换项（默认） | flex: 1，height: 32px，border-radius: 4px | bg: transparent，color: Neutral-550，仅图标 |
| 切换项（激活） | 同上 + gap: 6px | bg: white，box-shadow，color: Neutral-900，图标 + 文字 |
| 主导航容器 | flex: 1，padding: 16px 12px 24px，gap: 12px | — |
| 导航项 | width: 100%，min-height: 40px，padding: 8px 20px，border-radius: 6px | — |
| 导航项 Default | bg: transparent，color: Neutral-700 | font-weight: 400 |
| 导航项 Hover | bg: Neutral-100，color: Neutral-900 | transition: 0.2s ease |
| 导航项 Active | bg: Neutral-Special，color: Brand-Blue-500 | font-weight: 500 |
| 跨模块导航 | padding: 16px 12px 24px，gap: 12px | border-top: 1px solid Neutral-200，规格与主导航相同 |
| 用户区域 | padding: 8px 8px 12px | border-top: 1px solid Neutral-200 |

---

## Brand / 主色系

### Brand/Blue（普鲁士蓝）

| 变量名 | Hex | RGB | 用途 |
|--------|-----|-----|------|
| `Brand/Blue/900` | `#00334D` | rgb(0, 51, 77) | — |
| `Brand/Blue/800` | `#044562` | rgb(4, 69, 98) | — |
| `Brand/Blue/700` | `#095A77` | rgb(9, 90, 119) | — |
| `Brand/Blue/600` | `#106F8C` | rgb(16, 111, 140) | 点击态 |
| `Brand/Blue/500` | `#1985A1` | rgb(25, 133, 161) | **主色 base / Primary 按钮 Default** |
| `Brand/Blue/400` | `#379FB4` | rgb(55, 159, 180) | 悬浮态 |
| `Brand/Blue/300` | `#5BB8C7` | rgb(91, 184, 199) | — |
| `Brand/Blue/200` | `#84D1D9` | rgb(132, 209, 217) | 一般禁用 |
| `Brand/Blue/100` | `#B3E8EC` | rgb(179, 232, 236) | 文字禁用 |
| `Brand/Blue/50`  | `#E8FEFF` | rgb(232, 254, 255) | 浅色/白底悬浮 |

### Brand/Teal（深松石青绿）

| 变量名 | Hex | RGB | 用途 |
|--------|-----|-----|------|
| `Brand/Teal/700` | `#163239` | rgb(22, 50, 57) | — |
| `Brand/Teal/600` | `#0F3F48` | rgb(15, 63, 72) | — |
| `Brand/Teal/500` | `#13505B` | rgb(19, 80, 91) | **Secondary 按钮 Default** |
| `Brand/Teal/400` | `#2B727C` | rgb(43, 114, 124) | 悬浮态 |
| `Brand/Teal/300` | `#4D969D` | rgb(77, 150, 157) | — |
| `Brand/Teal/200` | `#77BABD` | rgb(119, 186, 189) | 一般禁用 |
| `Brand/Teal/100` | `#ABDDDE` | rgb(171, 221, 222) | — |
| `Brand/Teal/50`  | `#F7FBFB` | rgb(247, 251, 251) | 浅色背景 |

### 文字悬停反馈色使用规则

> 适用于非 Link、非 Button 组件的文字类元素，在交互态（悬停）时的取色，按元素视觉权重区分。

| 元素类型 | 悬停色 Token | Hex | 说明 |
|---------|------------|-----|------|
| 大字号 / 加粗标题类（视觉权重高，默认色较深） | `Brand/Teal/500` | `#13505B` | 深色本身面积/粗细足够，色相变化清晰可辨 |
| 普通字重文字（不限定具体字号或元素，凡视觉权重未达到"加粗大标题"量级） | `Brand/Blue/500` | `#1985A1` | Teal/500 在普通字重下不够跳出，用更亮更饱和的 Blue/500 反差更明显 |

### Accent/Amber（琥珀金）

> 蓝色的互补色，用于点缀画面，非主色，偶尔使用。

| 变量名 | Hex | RGB | 用途 |
|--------|-----|-----|------|
| `Accent/Amber/900` | `#4D2A00` | rgb(77, 42, 0) | — |
| `Accent/Amber/800` | `#794906` | rgb(121, 73, 6) | — |
| `Accent/Amber/700` | `#A66D11` | rgb(166, 109, 17) | — |
| `Accent/Amber/600` | `#D29420` | rgb(210, 148, 32) | 点击态 |
| `Accent/Amber/500` | `#FFBE33` | rgb(255, 190, 51) | **常规态 base** |
| `Accent/Amber/400` | `#FFCF57` | rgb(255, 207, 87) | 悬浮态 |
| `Accent/Amber/300` | `#FFDE7B` | rgb(255, 222, 123) | — |
| `Accent/Amber/200` | `#FFEAA0` | rgb(255, 234, 160) | 一般禁用 |
| `Accent/Amber/100` | `#FFF4C4` | rgb(255, 244, 196) | — |
| `Accent/Amber/50`  | `#FFFCE8` | rgb(255, 252, 232) | 浅色背景 |

---

## 主题系统（Theme）

> 知本旗下产品共享同一套 Design Token，但因产品定位不同，以不同主色为主导。组件规范中凡涉及 Active 色、强调色、焦点环、指示器，均指"当前产品主题色"，不在组件层单独列 Teal / Blue 两套。

### 产品主题对照

| 产品 | 主题色 | Token | Hex | 说明 |
|------|--------|-------|-----|------|
| **今日速递** | Blue | `Brand/Blue/500` | `#1985A1` | 主导交互色；偶尔用 Brand/Teal 做大面积背景色块 |
| **全景** | Teal | `Brand/Teal/500` | `#13505B` | 主导交互色；部分文字高亮使用 Brand/Blue |

### 使用约定

- 所有组件的 Active 态、指示器、焦点环均跟随当前产品主题色；组件规范不单独定义 Teal / Blue 两套。
- 两种主色均属已定义的 Brand token，主题切换不引入新颜色。
- 工程实现上，通过在页面或容器层挂载修饰类切换主题，组件本身不感知具体色值。

---

## 功能色

### Status/Red（危险红）

| 变量名 | Hex | RGB | 用途 |
|--------|-----|-----|------|
| `Status/Red/900` | `#4D000F` | rgb(77, 0, 15) | — |
| `Status/Red/800` | `#730517` | rgb(115, 5, 23) | — |
| `Status/Red/700` | `#9A0D20` | rgb(154, 13, 32) | — |
| `Status/Red/600` | `#C0192A` | rgb(192, 25, 42) | **Danger 按钮 Default / Disabled** |
| `Status/Red/500` | `#E72836` | rgb(231, 40, 54) | 表单报错边框 |
| `Status/Red/400` | `#EC4C51` | rgb(236, 76, 81) | — |
| `Status/Red/300` | `#F17171` | rgb(241, 113, 113) | — |
| `Status/Red/200` | `#F59A97` | rgb(245, 154, 151) | — |
| `Status/Red/100` | `#FAC3BF` | rgb(250, 195, 191) | — |
| `Status/Red/50`  | `#FFEAE8` | rgb(255, 234, 232) | 背景浅底 |

### Status/Green（成功绿）

| 变量名 | Hex | RGB | 用途 |
|--------|-----|-----|------|
| `Status/Green/900` | `#004D0E` | rgb(0, 77, 14) | — |
| `Status/Green/800` | `#0B6319` | rgb(11, 99, 25) | — |
| `Status/Green/700` | `#1C7A27` | rgb(28, 122, 39) | — |
| `Status/Green/600` | `#32913A` | rgb(50, 145, 58) | — |
| `Status/Green/500` | `#4DA852` | rgb(77, 168, 82) | **成功态 base** |
| `Status/Green/400` | `#66B967` | rgb(102, 185, 103) | — |
| `Status/Green/300` | `#83CB82` | rgb(131, 203, 130) | — |
| `Status/Green/200` | `#A4DCA1` | rgb(164, 220, 161) | — |
| `Status/Green/100` | `#C6EEC3` | rgb(198, 238, 195) | — |
| `Status/Green/50`  | `#EBFFE8` | rgb(235, 255, 232) | 背景浅底 |

### Status/Orange（警告橙）

| 变量名 | Hex | RGB | 用途 |
|--------|-----|-----|------|
| `Status/Orange/900` | `#4D1B00` | rgb(77, 27, 0) | — |
| `Status/Orange/800` | `#763005` | rgb(118, 48, 5) | — |
| `Status/Orange/700` | `#A04B0D` | rgb(160, 75, 13) | — |
| `Status/Orange/600` | `#CA6919` | rgb(202, 105, 25) | — |
| `Status/Orange/500` | `#F48A29` | rgb(244, 138, 41) | **警告态 base** |
| `Status/Orange/400` | `#F6A54E` | rgb(246, 165, 78) | — |
| `Status/Orange/300` | `#F8BD73` | rgb(248, 189, 115) | — |
| `Status/Orange/200` | `#FBD29A` | rgb(251, 210, 154) | — |
| `Status/Orange/100` | `#FDE6C1` | rgb(253, 230, 193) | — |
| `Status/Orange/50`  | `#FFF7E8` | rgb(255, 247, 232) | 背景浅底 |

### Status/Blue（信息蓝）

| 变量名 | Hex | RGB | 用途 |
|--------|-----|-----|------|
| `Status/Blue/900` | `#000D4D` | rgb(0, 13, 77) | — |
| `Status/Blue/800` | `#061C74` | rgb(6, 28, 116) | — |
| `Status/Blue/700` | `#0F309B` | rgb(15, 48, 155) | — |
| `Status/Blue/600` | `#1D49C3` | rgb(29, 73, 195) | — |
| `Status/Blue/500` | `#2D65E9` | rgb(45, 101, 233) | **信息态 base** |
| `Status/Blue/400` | `#5185EE` | rgb(81, 133, 238) | — |
| `Status/Blue/300` | `#75A3F2` | rgb(117, 163, 242) | — |
| `Status/Blue/200` | `#9ABFF7` | rgb(154, 191, 247) | — |
| `Status/Blue/100` | `#C0DAFB` | rgb(192, 218, 251) | — |
| `Status/Blue/50`  | `#E8F3FF` | rgb(232, 243, 255) | 背景浅底 |

---

## Neutral / 中性灰

> 冷灰色系，Notion / Linear 风格

| 变量名 | Hex | RGB | 用途 |
|--------|-----|-----|------|
| `Neutral/900` | `#212529` | rgb(33, 37, 41) | text-primary / 主文字 / **Tertiary 按钮 Default** |
| `Neutral/800` | `#383E46` | rgb(56, 62, 70) | — |
| `Neutral/700` | `#495057` | rgb(73, 80, 87) | — |
| `Neutral/600` | `#6C757D` | rgb(108, 117, 125) | text-secondary / 次要文字 |
| `Neutral/550` | `#899197` | rgb(137, 145, 151) | muted 文字 |
| `Neutral/500` | `#ADB5BD` | rgb(173, 181, 189) | placeholder / 禁用文字 |
| `Neutral/400` | `#CED4DA` | rgb(206, 212, 218) | — |
| `Neutral/300` | `#DEE2E6` | rgb(222, 226, 230) | — |
| `Neutral/200` | `#E9ECEF` | rgb(233, 236, 239) | **Ghost 按钮 bg / Outline 描边** |
| `Neutral/100` | `#F8F9FA` | rgb(248, 249, 250) | — |
| `Neutral/50`  | `#FCFCFC` | rgb(252, 252, 252) | bg-page / 页面背景 |
| `Neutral/Special` | `#ECF1F2` | rgb(236, 241, 242) | 特殊背景（侧边栏活跃项等） |
| `Neutral/0`   | `#FFFFFF` | rgb(255, 255, 255) | bg-card / 卡片背景 / **按钮白色文字** |

---

## 语义化别名

> 这些别名将功能含义与具体色值解耦，推荐在组件中优先引用语义变量。

| 语义变量 | 指向变量 | Hex | 用途 |
|---------|---------|-----|------|
| **双主色** | | | |
| `Semantic/Color/Primary` | `Brand/Blue/500` | `#1985A1` | 品牌主色·蓝（小面积高亮、强调文字） |
| `Semantic/Color/Primary/Deep` | `Brand/Teal/500` | `#13505B` | 品牌主色·深青（大面积使用，与蓝搭配） |
| **文字色** | | | |
| `Semantic/Text/Inverse` | `Neutral/0` | `#FFFFFF` | 反色文字（深色背景上） |
| `Semantic/Text/Primary` | `Neutral/900` | `#212529` | 主要文字 |
| `Semantic/Text/Secondary` | `Neutral/800` | `#383E46` | 仅在需要 4 个以上文字层级时使用，作为 Primary 与 Tertiary 之间的过渡层；2–3 层场景跳过此层，直接用 Tertiary |
| `Semantic/Text/Tertiary` | `Neutral/700` | `#495057` | 三级文字 |
| `Semantic/Text/Quaternary` | `Neutral/600` | `#6C757D` | 四级文字 |
| `Semantic/Text/Muted` | `Neutral/550` | `#899197` | 弱化文字 |
| `Semantic/Text/Disabled` | `Neutral/500` | `#ADB5BD` | 禁用文字 |
| `Semantic/Text/InverseDisabled` | `Neutral/600` | `#6C757D` | 深色背景上的禁用文字 |
| **背景色** | | | |
| `Semantic/BG/Canvas` | `Neutral/50` | `#FCFCFC` | 页面级最底层画布背景 |
| `Semantic/BG/Default` | `Neutral/100` | `#F8F9FA` | 通用页面/区块默认背景 |
| `Semantic/BG/Surface` | `Neutral/0` | `#FFFFFF` | 卡片、弹窗、浮层等提升层背景 |
| `Semantic/BG/Sunken` | `Neutral/200` | `#E9ECEF` | 输入框、内嵌区域等下沉层背景 |
| **边框** | | | |
| `Semantic/Border/Faint` | `Neutral/100` | `#F8F9FA` | 极轻边框 |
| `Semantic/Border/Default` | `Neutral/200` | `#E9ECEF` | 默认边框 |
| `Semantic/Border/Emphasis` | `Neutral/300` | `#DEE2E6` | 强调边框 |
| `Semantic/Border/Strong` | `Neutral/400` | `#CED4DA` | 强边框 |
| **功能色** | | | |
| `Semantic/Color/Error` | `Status/Red/600` | `#C0192A` | 危险/错误 |
| `Semantic/Color/Success` | `Status/Green/500` | `#4DA852` | 成功 |
| `Semantic/Color/Warning` | `Status/Orange/500` | `#F48A29` | 警告 |
| `Semantic/Color/Info` | `Brand/Blue/400` | `#379FB4` | 信息 |
| **遮罩** | | | |
| `Semantic/Color/Scrim` | `Neutral/900 @ 50% opacity` | — | Modal / Drawer 背景遮罩，非纯色 |

---

## 字体系统

> 适用范围：Web 端 + 移动端  
> 来源：知本智库_字体等级与色彩系统规范_v5

### 字体家族

| 场景 | 字体栈 |
|------|--------|
| 界面与内容 | `"PingFang SC", "Microsoft YaHei", sans-serif` |

- **PingFang SC**：Mac / iOS 系统字体，优先使用
- **Microsoft YaHei**：Windows 系统降级字体
- **sans-serif**：CSS 通用字体族关键字，当前面字体均不可用时由浏览器自动选择系统默认无衬线字体兜底
- 不引入自定义 Web 字体，依赖系统字体保证加载性能

---

### 双轨设计原则

知本产品同时承载两类用户行为：

- **扫视型操作**：导航切换、表单填写、数据表格浏览
- **持续阅读**：文献摘要、科研问答输出、知识内容浏览

两种行为对字体要求差异显著，采用**双轨字体系统**：

| 轨道 | 适用区域 | 设计目标 |
|------|---------|---------|
| **界面层** | 导航、表单、表格、弹窗等界面组件 | 信息密度优先，紧凑清晰 |
| **内容层** | 问答输出、文献摘要、文章正文 | 阅读舒适度优先，减少眼疲劳 |

两套规范独立，互不影响。非核心功能页面（如更新日志、帮助文档）可混用。设计稿中需明确标注每个文字元素所属轨道。

Token 命名约定：界面层使用 `--ui-` 前缀，内容层使用 `--content-` 前缀。

---

### 界面层字体等级

用于界面骨架组件，信息密度优先。

| Token | 字号 | 行高 | 使用场景 |
|-------|------|------|---------|
| `--ui-text-display` | 28px | 1.25 | 登录页、落地页视觉核心标题，工具内页几乎不用 |
| `--ui-text-h1` | 26px | 1.25 | 每个页面唯一，当前页面名称（如"个人设置""收藏"）|
| `--ui-text-h2` | 18px | 1.4 | 功能区块标题、弹窗标题、Drawer 主标题 |
| `--ui-text-h3` | 16px | 1.5 | 较重要的卡片标题、详情面板小节标题、需突出的表单分组 |
| `--ui-text-h4` | 15px | 1.5 | 普通卡片标题、侧边栏分区名、次级表单分组 |
| `--ui-text-body` | 14px | 1.6 | UI 说明文字、描述性段落 |
| `--ui-text-small` | 13px | 1.6 | 表格内容、导航菜单项、表单 Label、辅助说明 |
| `--ui-text-caption` | 12px | 1.5 | 时间戳、作者、字数统计等次级元数据 |
| `--ui-text-label` | 12px | 1.2 | 侧边栏分组标签、设置页分区标题；字间距 0.05em，颜色用 `Semantic/Text/Tertiary` |

**说明：**
- `--ui-text-h3`（16px）与 `--ui-text-h4`（15px）的区分依据是内容的强调程度，而非严格层级嵌套
- `--ui-text-label` 与 `--ui-text-caption` 同为 12px，通过字间距和颜色（Tertiary）与普通文字区分

---

### 内容层字体等级

用于 AI 问答输出、文献摘要、正文段落等需持续阅读的场景，字号偏大，行高更宽松。

| Token | 字号 | 行高 | 使用场景 |
|-------|------|------|---------|
| `--content-text-h1` | 20px | 1.3 | 内容区最高级标题（较少使用）|
| `--content-text-h2` | 18px | 1.4 | 内容区主要章节标题 |
| `--content-text-h3` | 16px | 1.5 | 内容区小节标题 |
| `--content-text-body` | 16px | 1.75 | 正文段落、科研问答回答、文章主体 |
| `--content-text-small` | 14px | 1.7 | 文献摘要列表、条目说明 |
| `--content-text-caption` | 12px | 1.5 | 来源引用、脚注，不用于主要阅读内容 |

**与界面层的关键差异：**
- Body 从 14px 升至 16px，行高从 1.6 升至 1.75
- Small 从 13px 升至 14px，适合摘要等辅助阅读内容
- Caption（12px）不用于正文，仅限元数据

---

### 字重系统

字重与字号完全独立，不绑定特定字号范围，根据场景的语义和视觉需求自由选择。

| Token | 值 | 语义名 | 使用场景 |
|-------|-----|-------|---------|
| `--font-weight-regular` | 400 | Regular | 正文、说明、辅助信息，默认状态 |
| `--font-weight-medium` | 500 | Medium | 标题、强调、激活态导航项、表格表头 |
| `--font-weight-semibold` | 600 | Semibold | 需要更强视觉权重的强调场景 |

字号等级 Token 中标注的字重为该等级的**默认字重**，可根据具体场景搭配其他字重。

---

### 行高规律

| 字号范围 | 推荐行高 | 原因 |
|---------|---------|------|
| 26–28px | 1.25 | 大字号行高过大显松散 |
| 15–18px | 1.4–1.5 | 中等字号标准行高 |
| 13–14px（界面层）| 1.6 | 界面文字以扫视为主 |
| 16px（内容层正文）| 1.75 | 长时间阅读，行高是舒适度最重要的参数 |
| 徽章、标签 | 1.2（最小值）| 固定高度组件以 flex 居中，最低不得低于 1.2，防止英文字母被截断 |

段落间距应明显大于行间距，内容层段落间距建议不低于 12px。

---

### 移动端字号差异

| 等级 | Web 界面层 | 移动端界面层 | 调整方向 |
|------|----------|-----------|---------|
| H1 | 26px | 22px | 略小，屏幕窄大标题挤占内容空间 |
| H2 | 18px | 17px | 略小 |
| H3 | 16px | 15px | 略小 |
| H4 | 15px | 14px | 略小 |
| Body | 14px | 14px | 不变 |
| 内容层 Body | 16px | 15–16px | 基本不变，移动端 PPI 高阅读距离近 |
| Small | 13px | 13px | 不变 |
| Caption | 12px | 12px | 不变，移动端阅读安全下限 |

---

### 无障碍（A11y）对比度要求

| 文字类型 | WCAG AA 最低要求 | WCAG AAA 推荐 |
|---------|----------------|--------------|
| 正文（≥14px 加粗 / ≥18px 常规）| 3:1 | 4.5:1 |
| 小字号（< 14px 加粗 / < 18px 常规）| 4.5:1 | 7:1 |

知本产品建议所有正文内容达到 **WCAG AA 标准**，内容层核心阅读区域尽量达到 **AAA 标准**。

---

### 使用约束

**不要做：**
- 将界面层字号直接用于文献摘要等长文本内容
- 将内容层字号用于表格单元格、导航菜单等界面组件
- 在正文中使用 12px 以下字号
- 用纯黑 `#000000` 作为正文颜色
- 在代码中硬编码像素值，应统一使用 Token 名称

**要做：**
- 每个页面最多使用 3–4 个字体等级
- `--ui-text-h1`（26px）每页只出现一次
- **任何场景行高不低于 1.2**（含徽章、标签等固定高度组件）
- 内容层行高不低于 1.7
- 段落间距明显大于行间距
- 字号和颜色共同承担层级区分职责，不只依赖字号大小
- 字号与字重独立选择，根据场景语义和视觉判断自由组合
- 设计稿中明确标注每个文字元素所属轨道（界面层 / 内容层）

---

## 间距系统（Spacing）

> 适用范围：Web 端 + 移动端  
> 基准单位 4px，双层结构：基础 Scale + 语义别名。组件中使用语义别名，不直接使用原始 Token 或硬编码像素值。间距表达的是元素间关系疏密的结构性判断，与设备物理特性无关（不同于字号需要因阅读距离/屏幕 PPI 做 Web/移动端差异化调整），故手机端直接复用本节 Scale，不单独定义。

### 核心原则

间距表达元素之间的关系远近：**间距越小，关系越紧密**。同一组的元素使用相同间距，不同组之间的间距明显更大，让用户无需阅读内容就能感知信息层级。

---

### 基础 Scale

| Token | 值 |
|-------|-----|
| `--space-1` | 4px |
| `--space-1.5` | 6px（仅用于图标与文字紧密配对场景，如图标+文案行内组合；不用于其他通用间距） |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 20px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-10` | 40px |
| `--space-12` | 48px |
| `--space-16` | 64px |

特殊值：`30px`，不在 4x Scale 内，仅用于弹窗与卡片内边距，不作为通用间距扩散。

---

### 语义别名

#### inline — 同行元素之间的 gap

| Token | 值 | 层级含义 |
|-------|-----|---------|
| `--space-inline-xs` | 8px | 图标与文字间距、行内紧密组合 |
| `--space-inline-sm` | 12px | 导航图标↔文字、行内组件间距 |
| `--space-inline-md` | 16px | 元数据大组间距 |
| `--space-inline-lg` | 20px | 元数据行整体 gap |

#### stack — 垂直方向的 gap

| Token | 值 | 层级含义 |
|-------|-----|---------|
| `--space-stack-xs` | 8px | 标题↔副标题、强相关元素堆叠 |
| `--space-stack-sm` | 12px | 弹窗内容子项 |
| `--space-stack-md` | 16px | 表单项间距 |
| `--space-stack-lg` | 24px | 卡片内区块间距 |
| `--space-stack-xl` | 40px | 页面级区块之间 |

#### inset — 容器内边距

| Token | 值 | 层级含义 |
|-------|-----|---------|
| `--space-inset-xs` | 8px | 极小组件内边距（Tooltip、Badge 等）|
| `--space-inset-sm` | 12px | 小组件内边距 |
| `--space-inset-md` | 16px | 标准组件内边距（输入框、AI 解读区等）|
| `--space-inset-modal` | 30px | 弹窗与卡片内边距（特殊值）|

---

### 使用规则

**要做：**
- 使用语义别名（如 `--space-inset-md`），不直接使用原始 Token（如 `--space-4`）
- 新增间距前先确认是否有现有 Token 可复用
- `--space-inset-modal`（30px）仅用于弹窗和卡片内边距

**不要做：**
- 在代码中硬编码像素值（如 `gap: 8px`），应写 `gap: var(--space-inline-xs)`
- 创造不在 Scale 内的新间距值（如 10px、14px、22px）

---

## 圆角系统（Radius）

> 基准字号 1rem = 16px。MD 中使用 rem（供 AI / 开发引用），HTML 预览使用 px（供视觉核对）。

### Token 表

| Token | rem | px |
|-------|-----|----|
| `radius-xxs` | 0.25rem | 4px |
| `radius-xs` | 0.375rem | 6px |
| `radius-s` | 0.5rem | 8px |
| `radius-sm` | 0.625rem | 10px |
| `radius-m` | 0.75rem | 12px |
| `radius-l` | 1rem | 16px |
| `radius-xl` | 1.25rem | 20px |

### 应用场景

| Token | 适用组件 |
|-------|---------|
| `radius-xxs` · 4px | 代码块、字段内小按钮、表格单元格内的标签 |
| `radius-xs` · 6px | 常规按钮（Button）、单行输入框（Input Large / Medium） |
| `radius-s` · 8px | 多行输入框（Textarea）、小卡片、气泡（Tooltip、Popover） |
| `radius-sm` · 10px | 常规内容承载卡片 |
| `radius-m` · 12px | 问答卡片、弹出菜单 / 下拉列表、图片 / 附件预览图 |
| `radius-l` · 16px | 模态对话框、侧边栏容器 |
| `radius-xl` · 20px | 大背景、特殊强调场景 |

---

## 阴影变量

| 变量名 | CSS | 用途 |
|--------|-----|------|
| `Shadow/S` | `0 2px 2px -1px rgba(22,50,57,.04), 0 1px 2px -1px rgba(22,50,57,.04)` | 基础容器、内容层 |
| `Shadow/M` | `0 4px 12px -2px rgba(22,50,57,.08), 0 3px 6px -3px rgba(22,50,57,.12)` | 卡片 Hover、导航菜单、下拉 |
| `Shadow/L` | `0 6px 21px -2px rgba(22,50,57,.12), 0 4px 9px -3px rgba(22,50,57,.12)` | 右侧侧边栏、局部对话框 |
| `Shadow/XL` | `0 9px 44px -2px rgba(24,39,75,.14), 0 4px 14px -3px rgba(22,50,57,.12)` | 核心模态框、全屏预览、警示弹窗 |

---

## Z-index 层级系统

层级从低到高共 9 层，值之间留有间隙以便局部微调。

| Token | 值 | 说明 |
|-------|----|------|
| `--z-index-float` | `100` | 画布浮层：节点操作手柄、行内编辑工具栏（锚定于画布元素上方） |
| `--z-index-sticky` | `300` | 固定栏：顶部工具栏、吸顶导航（跟随页面滚动保持可见） |
| `--z-index-dropdown` | `1000` | 下拉菜单：Select 组件列表、右键上下文菜单 |
| `--z-index-popover` | `1100` | 气泡面板：Popover 富内容面板、悬停卡片 |
| `--z-index-tooltip` | `1200` | 文字提示：Tooltip（轻量单行提示） |
| `--z-index-drawer` | `1300` | 侧边抽屉：Drawer 滑入面板 |
| `--z-index-overlay` | `1350` | 遮罩层：Modal 与 Drawer 的背景遮罩（scrim） |
| `--z-index-modal` | `1400` | 模态框：Dialog、确认弹窗 |
| `--z-index-toast` | `1500` | 通知提示：Toast（始终在最顶层，不被遮罩覆盖） |

### 使用规则

- **overlay（1350）高于 drawer（1300）**：当 Modal 在 Drawer 上方打开时，遮罩自然压住 Drawer，无需额外处理。
- **toast（1500）不受遮罩影响**：Toast 层级高于 overlay，始终可见。
- **画布内微调**：画布类场景的子元素（如节点选中框、锚点手柄）可在 `--z-index-float` 基础上使用 `±1` 微调，不得超过 `--z-index-sticky`。
- **禁止硬编码**：所有 z-index 值必须引用上表 token，禁止在组件代码中直接写数字。

---

## 动效 Token（Motion）

> 统一管理过渡时长与缓动函数，取代各组件章节中散落的硬编码值。

### 时长

| Token | 值 | 语义 |
|---|---|---|
| `--duration-fast` | `150ms` | 轻量弹层出场、Toast 离场 |
| `--duration-base` | `200ms` | 标准入场（Modal、Drawer、Popover） |

### 缓动函数

| Token | 值 | 语义 |
|---|---|---|
| `--easing-enter` | `ease-out` | 入场缓动 |
| `--easing-exit` | `ease-in` | 离场缓动 |

### 使用规则

- 所有组件动效的时长与缓动必须引用上表 token，禁止硬编码 `200ms` 等数值。
- 入场动效组合：`--duration-base` + `--easing-enter`
- 离场动效组合：`--duration-fast` + `--easing-exit`

---

## 按钮组件（Button）

> ComponentSet: `Button` · node `5274-3759`  
> Variants: **Type** (Primary / Secondary / Tertiary / Ghost / Outline / Danger) × **Size** (Large / Medium / Small) × **State** (Default / Hover / Active / Loading / Disabled)  
> 共 90 个变体

### 尺寸规格

| Size | 高度 | 水平内边距 | 字号 | 字重 | 圆角 |
|------|------|----------|------|------|------|
| **Large** | 48px | 20px | 16px | Medium (500) | `radius-xs`（6px） |
| **Medium** | 38px | 20px | 14px | Regular (400) | `radius-xxs`（4px） |
| **Small** | 28px | 12px | 12px | Regular (400) | `radius-xxs`（4px） |

- 布局：Horizontal Auto Layout，主轴居中对齐，垂直居中
- 字体：PingFang SC
- 描边：1px inside（仅 Outline 类型可见）

### 颜色规格（按类型 × 状态）

> **Hover / Active 实现规则**：通过色阶切换背景色，不使用伪元素叠层。深色按钮（Primary / Secondary / Tertiary / Danger）Hover 变亮一级、Active 再亮一级；浅色按钮（Ghost / Outline）Hover 变深一级、Active 再深一级。所有类型 Disabled 统一为整体 `opacity: 0.5`。

| 类型 | Default | Hover | Active | 文字色 |
|------|---------|-------|--------|--------|
| **Primary** | `Brand/Blue/500` `#1985A1` | `Brand/Blue/400` `#379FB4` | `Brand/Blue/300` `#5BB8C7` | `#FFFFFF` |
| **Secondary** | `Brand/Teal/500` `#13505B` | `Brand/Teal/400` `#2B727C` | `Brand/Teal/300` `#4D969D` | `#FFFFFF` |
| **Tertiary** | `Neutral/900` `#212529` | `Neutral/800` `#383E46` | `Neutral/700` `#495057` | `#FFFFFF` |
| **Ghost** | `Neutral/200` `#E9ECEF` | `Neutral/300` `#DEE2E6` | `Neutral/400` `#CED4DA` | `#212529` |
| **Outline** | `Neutral/0` + 描边 `Neutral/200` | `Neutral/200` `#E9ECEF` | `Neutral/300` `#DEE2E6` | `#212529` |
| **Danger** | `Status/Red/600` `#C0192A` | `Status/Red/500` `#E72836` | `Status/Red/400` `#EC4C51` | `#FFFFFF` |

> **Disabled 规则**：所有类型统一整体 `opacity: 0.5`，`pointer-events: none`

### 图标使用

| 位置 | 说明 | 适用场景 |
|------|------|---------|
| **Leading（左）** | 图标在文字左侧，间距 6px | 新建、删除、搜索、导出等有明确操作含义的图标 |
| **Trailing（右）** | 图标在文字右侧，间距 6px | 跳转、展开等表示方向或结果的图标（箭头类） |
| **Icon Only** | 仅图标，无文字，宽高相等 | 工具栏、紧凑布局；需配合 Tooltip 说明含义 |

- 图标尺寸随按钮尺寸对应：Large 20px / Medium 18px / Small 14px
- 图标库：优先使用 IconPark

### Loading · 加载状态

- 触发时机：用户点击后，接口响应返回前
- 样式：按钮左侧（Leading 位置）显示旋转 Spinner，文字保留（可改为进行时描述，如「保存」→「保存中」）
- 宽度锁定：Loading 状态下按钮宽度与 Default 保持一致，防止布局跳动
- 交互：`pointer-events: none`，不可再次点击，避免重复提交
- 并列次要按钮同步进入 Disabled 状态

**Spinner 样式**  
SVG 弧形，`stroke-linecap: round`，与 Spinner 组件同源。

| 按钮类型 | 轨道色 | 弧色 |
|---------|-------|------|
| 深色背景（Primary / Secondary / Tertiary / Danger） | `rgba(255,255,255,0.35)` | `#FFFFFF` |
| 浅色背景（Ghost / Outline） | `rgba(33,37,41,0.2)` | `#212529` |

Spinner 尺寸随按钮尺寸缩放，使用同一 viewBox（`0 0 27 27`）缩放输出：Large 18px / Medium 16px / Small 12px。

---

## 按钮组件变量使用速查

### 使用场景指南

| 类型 | 定位 | 典型场景 | 禁止场景 |
|------|------|---------|---------|
| **Tertiary** | 默认首选按钮，中性操作 | 确认、提交、保存、下一步、搜索、筛选、常规跳转等日常操作 | 不用于危险操作；避免与 Primary 同时出现在同一主操作区 |
| **Primary** | 高优先级强调，品牌色蓝 | 极重要的引导动作（如「开始使用」「立即升级」），需要用户高度关注的唯一核心入口 | 一屏内最多出现 1 个；不用于普通操作 |
| **Secondary** | 商业/付费相关强调，松石青 | 付费、订阅、开通会员、购买、兑换等与商业转化直接相关的操作 | 不用于非商业场景；不与 Primary 并列 |
| **Ghost** | 次要操作，低视觉权重 | 取消、返回、「稍后再说」、列表内的辅助操作、与主按钮并排的次选项 | 不单独作为页面唯一操作按钮 |
| **Outline** | 次要操作，有描边区分 | 需要与白色背景明确区分的次要操作，如弹窗内的「取消」、卡片内的「查看详情」 | 不用于深色背景；不用于主要操作 |
| **Danger** | 破坏性/不可逆操作，警示红 | 删除数据、清空记录、解除绑定、注销账号等操作后果不可逆的场景 | 不用于普通操作；需配合二次确认弹窗使用 |

### 优先级与共存规则

- 同一操作区内按钮优先级：**Tertiary > Ghost / Outline**（主次并排）
- Primary / Secondary 属于特殊强调，**不与 Tertiary 同区出现**
- Danger **必须单独出现**或放置在破坏性操作专属区域，不与其他类型并排

### 排列顺序

并列按钮：**次要操作在左，主要操作在右**。符合从左到右的阅读习惯，用户视线自然落在右侧的确认动作上。

### 变量速查

| 按钮类型 | Default | Hover | Active | 文字色 |
|---------|---------|-------|--------|--------|
| Primary | `Brand/Blue/500` `#1985A1` | `Brand/Blue/400` `#379FB4` | `Brand/Blue/300` `#5BB8C7` | `Neutral/0` |
| Secondary | `Brand/Teal/500` `#13505B` | `Brand/Teal/400` `#2B727C` | `Brand/Teal/300` `#4D969D` | `Neutral/0` |
| Tertiary | `Neutral/900` `#212529` | `Neutral/800` `#383E46` | `Neutral/700` `#495057` | `Neutral/0` |
| Ghost | `Neutral/200` `#E9ECEF` | `Neutral/300` `#DEE2E6` | `Neutral/400` `#CED4DA` | `Neutral/900` |
| Outline | `Neutral/0` + 描边 `Neutral/200` | `Neutral/200` `#E9ECEF` | `Neutral/300` `#DEE2E6` | `Neutral/900` |
| Danger | `Status/Red/600` `#C0192A` | `Status/Red/500` `#E72836` | `Status/Red/400` `#EC4C51` | `Neutral/0` |

> Disabled：所有类型整体 `opacity: 0.5`

---

## 输入框组件（Input/Field）

> ComponentSet: `Input/Field` · Type = Field × Size = Large / Medium / Small × State = 5  
> Textarea 作为独立变体（多行输入）

### 尺寸规格

| Size | 高度 | 水平内边距 | 字号 | 字重 | 圆角 | 典型场景 |
|------|------|----------|------|------|------|---------|
| **Large** | 48px | 16px | 16px | Regular (400) | `radius-xs`（6px） | Modal 表单、注册/登录页 |
| **Medium** | 38px | 12px | 14px | Regular (400) | `radius-xs`（6px） | 页面搜索栏、工具栏筛选 |
| **Small** | 32px | 8px | 13px | Regular (400) | `radius-xs`（6px） | 列表页顶部条搜索（历史/关注的学者/看过的/收藏）、紧凑工具栏、卡片内搜索 |

- 描边：1px inside
- 背景（Default / Focus / Filled）：`Neutral/0`（`#FFFFFF`）
- 背景（Disabled）：`Neutral/50`（`#FCFCFC`）

### 状态规格

| State | 描边颜色 | 变量 | 文字颜色 | 备注 |
|-------|---------|------|---------|------|
| Default | `#E9ECEF` | `Neutral/200` | `#ADB5BD` 占位符 | — |
| Focus | `#1985A1` | `Brand/Blue/500` | `#ADB5BD` 占位符 | 光标颜色同描边 |
| Filled | `#E9ECEF` | `Neutral/200` | `#212529` 输入值 | Trailing Clear 图标激活 |
| Disabled | `#E9ECEF` | `Neutral/200` | `#CED4DA` 占位符 | 背景 `Neutral/50`，`pointer-events: none` |
| Error | `#C0192A` | `Status/Red/600` | `#212529` 输入值 | 下方显示纯文字错误提示，无图标 |

> 占位符色统一使用 `Neutral/500`（`#ADB5BD`），Disabled 占位符降级为 `Neutral/400`（`#CED4DA`）

### Error 状态结构

- 错误提示文字：13px / Regular / `Status/Red/600`（`#C0192A`）
- 提示文字与输入框之间距：`--space-stack-xs`（8px）
- 无错误图标

### 图标插槽

| 位置 | 图标尺寸 | CSS 偏移 | 输入框左/右内边距 |
|------|---------|---------|--------------|
| Leading（前置） Large | 18px | `left: 14px` | `padding-left: 42px` |
| Leading（前置） Medium | 16px | `left: 12px` | `padding-left: 36px` |
| Leading（前置） Small | 14px | `left: 10px` | `padding-left: 32px` |
| Trailing Clear Large | 16px | `right: 12px` | `padding-right: 38px` |
| Trailing Clear Medium | 14px | `right: 10px` | `padding-right: 32px` |
| Trailing Clear Small | 12px | `right: 8px` | `padding-right: 28px` |

> 三档递减规则：Large 偏移冻结（Leading `left: 14`、Trailing `right: 12`），Medium / Small 按 2px 步进下调（Leading `left` 14→12→10，Trailing `right` 12→10→8）。

- Trailing Clear 图标：IconPark · Close；仅 Filled 状态显示
- Clear 按钮 Hover：背景 `Neutral/200`，圆角 `radius-xxs`（4px）
- 图标颜色：`Neutral/500`（`#ADB5BD`）

### 内部结构

```
Field（横向 Flex，position: relative）
├── [Optional] Leading Icon（position: absolute）
├── input（宽度撑满，padding 按插槽状态调整）
└── [Optional] Trailing Clear（position: absolute，Filled 时激活）
```

---

## Textarea · 多行输入

| 属性 | 值 | 变量 |
|------|---|------|
| 字号 | 14px | `--ui-text-body` |
| 字重 | Regular (400) | — |
| 内边距 | 12px 16px | — |
| 最小高度 | 96px | — |
| 圆角 | `radius-s`（8px） | 比单行输入略软，视觉区分 |
| 调整方向 | 仅垂直（`resize: vertical`） | — |
| 行高 | 1.6 | — |
| 描边 / 状态 | 同 Input 单行规则 | — |
| 背景 | `Neutral/0` | — |
| 占位符色 | `Neutral/500`（`#ADB5BD`） | — |

---

## 下拉选择组件（Select）

> 触发器外观与 Input 对齐，同一表单中两者高度保持一致。

### 尺寸规格

| Size | 高度 | 水平内边距 | 字号 | 圆角 | 典型场景 |
|------|------|----------|------|------|---------|
| **Large** | 48px | 16px | 16px | `radius-xs`（6px） | Modal 表单、注册/登录页 |
| **Medium** | 38px | 12px | 14px | `radius-xs`（6px） | 页面搜索栏、工具栏筛选 |
| **Small** | 32px | 8px | 13px | `radius-xs`（6px） | 表格行内筛选、紧凑工具栏、卡片内筛选 |

- 图标（Chevron）尺寸：Large 18px / Medium 16px / Small 14px
- 描边：1px inside
- 背景：`Neutral/0`（`#FFFFFF`）；Disabled 背景 `Neutral/50`（`#FCFCFC`）

### 下拉面板规格

| 属性 | 值 | Token |
|------|---|-------|
| 圆角 | 8px | `radius-s` |
| 内边距 | 8px | `--space-inset-xs` |
| 背景 | `#FFFFFF` | `Neutral/0` |
| 描边 | 1px solid `#E9ECEF` | `Semantic/Border/Default` |
| 阴影 | Shadow/M | — |
| 选项圆角 | 6px | `radius-xs` |
| 选中项背景 | `#FFFFFF` | `Neutral/0` |
| 选中项文字 | `#13505B` | `Brand/Teal/500` |
| 选中项对号 | 不显示 | — |

### 状态规格

与 Input 组件保持一致（见 [输入框组件状态规格](#状态规格)）。

| State | 描边 | 触发器文字 |
|-------|------|----------|
| Default | `Neutral/200`（`#E9ECEF`）| 占位符 `Neutral/500` |
| Open（打开） | `Brand/Blue/500`（`#1985A1`）| 占位符 `Neutral/500` |
| Filled（已选）| `Neutral/200` | 选中值 `Neutral/900` |
| Disabled | `Neutral/200` | `Neutral/400` |
| Error | `Status/Red/600`（`#C0192A`）| 占位符 `Neutral/500` |

---

## Modal 弹窗

> 参考预览文件：`设计系统/pages/modal-preview.html`

居中展示，配合遮罩层阻断当前流程。适用于确认操作、表单录入、内容预览。

### 弹层类型选型

| 类型 | 特征 | 适用场景 |
|------|------|---------|
| **Modal 弹窗** | 居中 · 有遮罩 · 阻断当前流程 | 确认操作、表单录入、预览内容 |
| **Drawer 抽屉** | 侧滑 · 有遮罩 · 不完全阻断 | 详情面板、筛选配置、属性编辑 |
| **Popover 气泡** | 锚点定位 · 无遮罩 · 点外关闭 | 操作菜单、快捷操作、补充说明 |
| **Tooltip** | Hover 触发 · 纯文字 · 无交互 | 图标说明、截断文字展开 |

### 通用规范

- 所有弹层支持 `Esc` 键关闭
- Modal 打开时页面主体禁止滚动；Popover 打开时不限制
- Modal 打开后键盘焦点锁定在内部，关闭后焦点回到触发元素

#### 尺寸规格

| 规格 | 宽度 | 圆角 |
|------|------|------|
| S | 480px | `radius-sm`（10px） |
| M | 600px | `radius-l`（16px） |
| L | 720px | `radius-l`（16px） |
| XL | 80vw | `radius-xl`（20px） |
| 最大高度 | — | max-height: 80vh |

#### 视觉规格

| 属性 | 值 | 变量 |
|------|---|------|
| 背景 | `#FFFFFF` | `Neutral/0` |
| 阴影 | Shadow/XL | — |
| 遮罩 | `#212529` opacity 50% | `Neutral/900` |
| 进入动效 | scale 0.94→1 + fade，200ms | — |
| 关闭方式 | Esc / 点击遮罩 | — |

#### 区域结构

**Header**（高度 70px）

| 属性 | 值 |
|------|---|
| Padding | 上 30px / 左右 30px / 下 16px |
| 布局 | 横向 Flex，`space-between`，垂直居中 |
| 标题 | 左侧，18px / 600 / `#212529` |
| 关闭图标 | 右侧，24×24px，点击关闭；Hover：背景 `Neutral/200`，`radius-xxs`（4px） |
| 区域分割线 | 无，靠 padding 区分层级 |

```
┌─────────────────────────────────────────┐
│  标题文字（18px/600）      ×（24×24）  │  ← padding: 30px 30px 16px
│                                         │
│  Content                                │  ← padding: 0 30px，gap: 12px
│                                         │
│  Footer（按钮组）                        │  ← padding: 30px
└─────────────────────────────────────────┘
```

**Content**（高度自适应，超长出滚动条）

| 属性 | 值 |
|------|---|
| Padding | 0 30px |
| 子项间距 | 12px |
| 正文字号 | 16px / 400 / `Semantic/Text/Tertiary`（`Neutral/700` · `#495057`） |

**Footer**（高度 98px）

| 属性 | 值 |
|------|---|
| Padding | 30px（四边） |
| 按钮组 | 横向排列，居右 |
| 次要按钮 | Ghost（`#E9ECEF` 背景，`#212529` 文字） |
| 主要按钮 | Tertiary（`#212529` 背景，`#FFFFFF` 文字） |

---

## Drawer 抽屉

> 参考预览文件：`设计系统/pages/drawer-preview.html`

从右侧滑入，配合遮罩但不完全阻断流程。适用于详情面板、筛选配置、属性编辑。

#### 视觉规格

| 属性 | 规范 |
|------|------|
| 出现方向 | 默认从右侧滑入；特殊场景可从左侧（不常用） |
| 宽度 | 窄 360px · 默认 480px · 宽 640px；最大不超过视口 70% |
| 高度 | 撑满视口高度 |
| 圆角 | 无圆角（与页面边缘相接） |
| 背景色 | `Neutral/0`（`#FFFFFF`） |
| 遮罩 | `Semantic/Color/Scrim`（Neutral/900 @ 50%）；点击遮罩可关闭 |
| 阴影 | `Shadow/L` 横向变体：`-6px 0 21px -2px rgba(22,50,57,.12), -4px 0 9px -3px rgba(22,50,57,.12)` |
| 动画 | 入场 `translateX(100%) → translateX(0)`，200ms ease-out；离场反向 |

#### 结构区域

**Header**

| 属性 | 值 |
|------|---|
| Padding | 24px 28px 16px |
| 布局 | 横向 Flex，`space-between`，垂直居中 |
| 标题 | 左侧，18px / 600 / `Semantic/Text/Primary`（`#212529`） |
| 关闭图标 | 右侧，容器 24×24px（IconPark: close）；Hover：背景 `Neutral/200`，`radius-xxs`（4px） |
| 分割线 | border-bottom 1px `Neutral/200` |

**Content**

| 属性 | 值 |
|------|---|
| Padding | 20px 28px |
| 正文字号 | 14px / 400 / 行高 1.6（`--ui-text-body`） |
| 正文颜色 | `Semantic/Text/Tertiary`（Neutral/700 · `#495057`） |
| 溢出 | overflow-y: auto |

**Footer**

| 属性 | 值 |
|------|---|
| Padding | 20px 28px |
| 分割线 | border-top 1px `Neutral/200` |
| 按钮组 | 居右；次要操作在左，主要操作在右 |
| 次要按钮 | Ghost |
| 主要按钮 | Tertiary |
| 危险操作场景 | 主按钮换 Danger |

**关闭触发**：右上角 × 按钮 / 点击遮罩 / Esc 键

---

## Popover 气泡弹窗

> 参考预览文件：`设计系统/pages/popover-preview.html`

锚点定位，无遮罩，点击外部关闭。适用于操作菜单、快捷操作、补充说明。

| 属性 | 值 |
|------|---|
| 最小宽度 | 160px |
| 圆角 | `radius-m`（12px） |
| 背景 | `#FFFFFF`（`Neutral/0`） |
| 描边 | `1px solid #E9ECEF`（`Semantic/Border/Default` / `Neutral/200`） |
| 阴影 | `Shadow/M` |
| 箭头 | 无 |
| 与触发元素间距 | 8px |
| 关闭方式 | Esc / 点击弹窗以外 |
| 进入动效 | fade + translateY(-4px)，150ms |
| 菜单行高 | 45px |
| 菜单文字 | 14px / 400 / `#212529` |
| 菜单悬停背景 | `::before` 叠 `rgba(0,0,0,0.06)` |

#### 位置策略

- 默认出现在触发元素**下方**，水平方向与触发元素**左对齐**
- 下方空间不足时，翻转到触发元素**上方**
- 右侧超出视口时，改为与触发元素**右对齐**
- 以上规则组合判断，确保 Popover 始终在可视区域内

---

## Tooltip 文字提示

> 参考预览文件：`设计系统/pages/tooltip-preview.html`

Hover 触发，纯文字，无交互。适用于图标说明、截断文字展开。

| 属性 | 值 |
|------|---|
| 触发方式 | Hover，200ms 延迟 |
| 背景 | `#212529` opacity 90%（`Neutral/900`） |
| 文字 | 14px / 400 / `#FFFFFF` |
| Padding | 上下 `--space-inset-xs`（8px）/ 左右 `--space-inset-sm`（12px） |
| 圆角 | `radius-s`（8px） |
| 消失时机 | 鼠标移开立即消失 |

---

## 标签组件（Tag）

### 样式变体

| 变体 | 描述 | 适用场景 |
|------|------|---------|
| Subtle | 背景色填充，无描边 | 状态标注、分类标签、文章类型 |
| Outlined | 白底 + 彩色描边 | 元数据展示（期刊分区、影响因子等） |
| Plain | `Neutral/100` 底色，无描边无圆角 | 与正文排列的元数据行内标签 |

### 颜色规格

#### Subtle
| 颜色 | 背景 Token | 文字 Token |
|------|-----------|-----------|
| Neutral | `Neutral/Special`（#ECF1F2） | `Neutral/700` |
| Teal | `Brand/Teal/50` | `Brand/Teal/700` |
| Success | `Status/Green/50` | `Status/Green/700` |

#### Outlined
| 颜色 | 描边 Token | 文字 Token |
|------|-----------|-----------|
| Neutral | `Neutral/200` | `Neutral/700` |
| Blue | `Brand/Blue/500` | `Brand/Blue/500` |
| Teal | `Brand/Teal/500` | `Brand/Teal/500` |
| Success | `Status/Green/500` | `Status/Green/500` |
| Amber | `Accent/Amber/500` | `Accent/Amber/500` |
| Warning | `Status/Orange/500` | `Status/Orange/500` |

#### Plain（元数据专用）
| 属性 | 值 |
|------|---|
| 背景 | `Neutral/100`（#F8F9FA） |
| 文字颜色 | `Teal/500` |
| 描边 | 无 |
| 圆角 | 0 |

### 尺寸规格

| 尺寸 | 高度 | 水平内边距 | 字号 | 字重 | 圆角 |
|------|------|-----------|------|------|------|
| Small | 20px | 8px | 12px | 500 | `radius-xxs`（4px） |
| Medium | 24px | 8px | 13px | 500 | `radius-xxs`（4px） |
| Large | 28px | 8px | 14px | 500 | `radius-xxs`（4px） |

#### Plain 特殊尺寸规格
| 属性 | 值 |
|------|---|
| 高度 | 20px（固定） |
| 字号 | 14px |
| 行高 | 1.2 — 须显式覆盖，不使用全局行高 |
| 上下内边距 | 3px |
| 左右内边距 | 4px |

### 交互状态

| 交互类型 | 说明 |
|---------|------|
| Static | 无交互，纯展示 |
| Clickable | Hover：`::before` 叠 `rgba(0,0,0,0.06)`；Active 转为实色填充 |
| Removable | 右侧带 × 按钮，点击触发移除回调 |

### 图标

优先使用 IconPark 图标，置于文字左侧，与文字间距 `space-inline-xs`（8px）。

---

## 徽标组件（Badge）

Badge 用于状态指示与计数标记，有三种形式：Dot（圆点）、Count（数字）、Label（文字标记）。可独立使用，也可叠加在图标、头像等元素上。

### 形式对比

| 形式 | 用途 | 独立使用 | 叠加使用 |
|------|------|----------|----------|
| Dot | 有/无状态指示（如未读） | 否 | 是 |
| Count | 具体数量 | 是 | 是 |
| Label | 文字状态标记 | 是 | 是 |

### Dot · 圆点

**尺寸**

| 规格 | 直径 | 适用场景 |
|------|------|---------|
| Small | 6px | 文字旁、小元素 |
| Medium | 8px | 图标、头像 |

**颜色**

- 仅使用 Danger（`Status/Red/600` `#C0192A`）
- 无 Neutral 灰色变体：已读/无活动时圆点直接隐藏，不显示灰点

**描边**

- 统一使用 2px 白色描边（`outline: 2px solid #fff`）
- 防止在深色背景上与宿主元素融色

**叠加位置**

| 宿主类型 | 位置 | 间距 | 说明 |
|---------|------|------|------|
| 图标 / 头像 | 右上角（top: -4px，right: -4px） | — | `position: absolute`，宿主需 `position: relative` |
| 纯文字 | 行内紧跟文字后 | 4px | `display: inline-flex; gap: 4px`，使用 Small（6px） |

---

### Count · 数字

**规格**：高度 16px，最小宽度 16px，padding 0 4px，字号 11px / 600，line-height: 1.2，pill 形（border-radius: 9999px），白色文字

**颜色**

- 仅使用 Danger（`Status/Red/600` `#C0192A`）
- 计数为 0 时 badge 直接隐藏

**截断规则**：超过 99 显示 `99+`

**叠加位置**：元素右上角（top: -5px，right: -5px）

---

### Label · 文字标记

**规格**：高度 16px，padding 0 6px，字号 11px / 600，line-height: 1.2，pill 形（border-radius: 9999px）

**颜色变体（Subtle）**

| 变体 | 背景 | 文字颜色 | 示例用途 |
|------|------|---------|---------|
| Brand | `Brand/Blue/50` `#E8FEFF` | `Brand/Blue/500` `#1985A1` | New |
| Danger | `Status/Red/50` `#FFEAE8` | `Status/Red/600` `#C0192A` | 紧急 / 即将下线 |
| Success | `Status/Green/50` `#EBFFE8` | `Status/Green/500` `#4DA852` | 已上线 |
| Warning | `Status/Orange/50` `#FFF7E8` | `Status/Orange/500` `#F48A29` | Beta |
| Neutral | `Neutral/100` `#F8F9FA` | `Neutral/600` `#6C757D` | 已归档 |

### 通用规则

- Dot 与 Count 叠加时，宿主容器使用 `position: relative`，badge 使用 `position: absolute`
- Dot 与 Count 颜色仅使用 Danger，不扩展其他颜色
- Label 不叠加在 Dot / Count 已使用的位置上，避免信息混乱

---

## 面包屑组件（Breadcrumb）

路径导航，帮助用户明确当前位置并快速回到上级页面。

### 规格

| 属性 | 值 |
|------|---|
| 字号 | 14px（默认）/ 12px（Small）/ 16px（Large） |
| 可点击层级字重 | 400 |
| 当前页字重 | 600 |
| 分隔符左右间距 | 各 8px |

### 颜色

| 元素 | Token | Hex |
|------|-------|-----|
| 可点击层级 | `Semantic/Text/Quaternary` → `Neutral/600` | `#6C757D` |
| 可点击层级悬停 | `Semantic/Text/Primary` → `Neutral/900` | `#212529` |
| 当前页 | `Semantic/Text/Primary` → `Neutral/900` | `#212529` |
| 分隔符 / | `Neutral/400`（纯装饰，无语义文字 token） | `#CED4DA` |

### 交互规则

- 当前页（最后一级）不可点击，字重 600，颜色 `Neutral/900`，明确标示用户位置
- 可点击层级悬停时颜色变为 `Neutral/900`，不使用品牌色，避免与正文链接混淆
- 分隔符 `/` 纯装饰，不参与交互

### 布局规则

- 放置在页面标题上方，与标题保持 8px 间距
- 路径层级不超过 4 级；层级过深时优先考虑重新规划信息架构
- 无折叠需求，无图标变体

---

## 空状态组件（Empty State）

### 结构

```
[插图]
[标题]
[描述文字]（可选）
[操作按钮]（可选）
```

### 层级类型

| 层级 | 使用场景 | 容器背景 | 插图尺寸 |
|------|---------|---------|---------|
| 页面级（Page-level） | 整页内容为空，如 404、无权限、加载失败 | 白色，虚线边框 | 原始尺寸 |
| 区块级（Section-level） | 某个内容区域为空，如卡片、面板内 | `Neutral/100`（`#F8F9FA`），实线边框 | 原始尺寸 |
| 行内（Inline） | 嵌入表格体、列表体内 | 透明，无边框 | 原始尺寸 ×50% |

### 视觉规格

| 属性 | 页面级 | 区块级 | 行内 |
|------|-------|-------|------|
| 内边距（上下） | 64px | 40px | 32px |
| 内边距（左右） | 24px | 24px | 16px |
| 标题字号 | 16px / 500 / `Neutral/700` | 14px / 500 / `Neutral/700` | 14px / 500 / `Neutral/700` |
| 描述字号 | 14px / 400 / `Neutral/600` | 13px / 400 / `Neutral/600` | 13px / 400 / `Neutral/600` |
| 描述最大宽度 | `24ch`（约 12 个汉字） | `24ch` | `24ch` |
| 描述与标题间距 | 8px | 8px | 8px |
| 按钮与描述间距 | 20px | 20px | — |

### 插图体系

共 6 张插图，均使用 `Neutral/600`（`#6C757D`）作为主色，白色为辅，风格统一。

| 插图 | 文件 | 适用场景 |
|------|------|---------|
| 放大镜 | `放大镜.svg` | 搜索无结果、筛选无结果、暂无检索历史 |
| 文件夹 | `文件夹.svg` | 文献集为空、列表暂无数据、暂无收藏/订阅 |
| 文本 | `文本.svg` | 暂无笔记、暂无报告、AI 内容未生成、暂无摘要/批注 |
| 图片 | `图片.svg` | 暂无图片/图表、附件预览不可用、封面图未设置 |
| 404 | `404.svg` | 页面不存在、链接已失效 |
| 出错 | `网络出错了.svg` | 网络连接失败、服务暂时不可用、权限不足、加载失败 |

### 操作按钮规则

| 场景 | 按钮类型 | 说明 |
|------|---------|------|
| 有主要操作（如新建、导入） | 主要按钮（neutral 填充） | 引导用户完成第一步 |
| 有次要操作（如清除筛选、重试） | 次要按钮（neutral 描边） | 操作权重低于主要 |
| 纯展示状态（无可操作项） | 不放按钮 | 如暂无图片、行内空列表 |

### 使用规则

- 描述文字控制在两行内，超出则精简文案
- 行内空状态不放操作按钮
- 同一页面若有多个区块同时为空，只在最主要的区块显示插图，其余使用纯文字提示

---

## 标签页组件（Tabs）

> 分为两种形态，职责不同，不可混用。

### 类型选型

| 类型 | 形态 | 适用场景 |
|------|------|---------|
| **Line Tabs** | 下划线指示器 | 页面级或区块级内容导航切换，如"概览 / 文献 / 笔记" |
| **Segment Control** | 填充背景容器 | 同一内容的视图/排序方式切换，如"列表 / 卡片"、"相关度 / 时间" |

---

### Line Tabs

#### 尺寸规格

| Size | 高度 | 左右内边距 | 字号 | 图标尺寸 |
|------|------|----------|------|---------|
| **Medium** | 40px | 16px | 14px | 16px |
| **Small** | 32px | 12px | 13px | 14px |

- 布局：横向 Flex，图标在文字左侧，间距 6px
- 指示器：2px 实线，宽度与 Tab 项等宽，叠在容器底部分割线上方
- 容器底部分割线：1px solid `Neutral/200`（`#E9ECEF`）

#### 颜色规格

| 状态 | 文字颜色 | 指示器 | 字重 |
|------|---------|--------|------|
| Default | `Neutral/550`（`#899197`） | 无 | 400 |
| Hover | `Neutral/900`（`#212529`） | 无 | 400 |
| Active | 当前产品主题色（见[主题系统](#主题系统theme)） | 同文字色 | 500 |
| Disabled | 默认态颜色 `opacity: 0.5` | 无 | 400 |

数字角标 Active 态继承主题色，`opacity: 0.7`。

#### 数字角标

- 数字跟在文字后，括号包裹，如"参考文献 (24)"
- 颜色与 Tab 文字色一致，不使用 Badge 组件
- Active 态数字颜色同文字，`opacity: 0.7`

#### 图标

- 来源：IconPark 官方图标库
- 尺寸：Medium 16px / Small 14px
- 位置：文字左侧，间距 6px
- 颜色随 Tab 状态同步变色（`color: currentColor`）

---

### Segment Control

#### 尺寸规格

| 属性 | 值 |
|------|---|
| 容器背景 | `Neutral/200`（`#E9ECEF`） |
| 容器内边距 | 3px |
| 容器圆角 | `radius-xs`（6px） |
| 选项高度 | 28px |
| 选项左右内边距 | 12px（纯图标型固定宽度 32px） |
| 选项圆角 | `radius-xxs`（4px） |
| 字号 | 13px |

#### 颜色规格

| 状态 | 背景 | 文字颜色 | 字重 |
|------|------|---------|------|
| Default | 透明 | `Neutral/600`（`#6C757D`） | 400 |
| Hover | 透明 | `Neutral/900`（`#212529`） | 400 |
| Active | `Neutral/0`（`#FFFFFF`）+ `Shadow/S` | `Neutral/900`（`#212529`） | 500 |
| Disabled | 透明，`opacity: 0.5` | `Neutral/600` | 400 |

#### 内容变体

| 变体 | 说明 |
|------|------|
| 纯文字 | 默认形式，选项 2–4 个 |
| 图标 + 文字 | 图标 14px，位于文字左侧，间距 6px |
| 纯图标 | 选项宽度固定 32px，须配合 Tooltip 说明含义，仅用于含义明确的视图切换 |

---

### 使用规则

**不要做：**
- 用 Segment Control 做页面级导航
- 用 Line Tabs 做视图切换控制
- Line Tabs 选项超过 6 个（超出说明信息架构需要重新梳理）
- Segment Control 选项超过 4 个

**要做：**
- 同一页面内 Line Tabs 与 Segment Control 可共存，职责各自独立
- Segment Control 纯图标变体必须配合 Tooltip
- 图标来源统一使用 IconPark

---

## 页面提示组件（Alert / Banner）

> 参考预览文件：`设计系统/pages/alert-preview.html`

页面级提示条。内嵌于内容区（Alert）或紧贴页面顶部（Banner），持久展示状态或推广信息。

### 基础规格

| 属性 | 值 | Token |
|------|-----|-------|
| 背景 | 白底 | `--neutral-0` |
| 边框 | `1px solid` | `--neutral-200` |
| 圆角 | 8px | `--radius-s` |
| 上下内边距 | 12px | `--space-inset-sm` |
| 左右内边距 | 16px | `--space-inset-md` |
| 图标 ↔ 内容间距 | 8px | `--space-inline-xs` |
| 图标尺寸 | 20px，IconPark filled 主题 | — |
| 标题字号 / 字重 | 14px / 500 | `--ui-text-body` · `--font-weight-medium` |
| 标题颜色 | — | `--neutral-900` |
| 正文字号 / 字重 | 14px / 400 | `--ui-text-body` · `--font-weight-regular` |
| 正文颜色 | — | `--neutral-700` |
| 操作链接字号 / 字重 | 14px / 500，随变体取色 | `--ui-text-body` · `--font-weight-medium` |
| 关闭按钮尺寸 | 24 × 24px | — |
| 关闭按钮圆角 | 6px | `--radius-xs` |
| 关闭按钮图标色 | — | `--neutral-500` |
| 关闭按钮 Hover 背景 | `Neutral/200`，所有变体统一 | `--neutral-200` |
| 无障碍 | `role="alert"` 加在容器上 | — |

### 语义变体

| 变体 | 图标（IconPark filled） | 操作链接色 |
|------|------------------------|-----------|
| Info | Info · `Brand/Blue/400` | `Brand/Blue/600` |
| Success | CheckOne · `Status/Green/500` | `Status/Green/600` |
| Warning | Attention · `Status/Orange/500` | `Status/Orange/600` |
| Error | CloseOne · `Status/Red/600` | `Status/Red/700` |

> 关闭按钮 Hover 背景：所有变体统一用 `Neutral/200`

### 结构组合

| 组合 | 说明 |
|------|------|
| 仅正文 | 图标 + 正文 + 关闭按钮 |
| 标题 + 正文 | 图标 + 标题 + 正文 + 关闭按钮 |
| 标题 + 正文 + 操作链接 | 在正文下方追加操作链接，`margin-top: --space-stack-xs` |

### 中性变体（功能推广 / 新功能提示）

用于运营信息、功能上线通知、付费引导，不传达系统状态，不与语义变体混用。

| 属性 | 值 | Token |
|------|-----|-------|
| 背景 | 白底 | `--neutral-0` |
| 边框 | `1px solid` | `--neutral-200` |
| 阴影 | — | `--shadow-s` |
| 无语义图标 | 改用 Badge Label 组件替代 | — |

**Badge Label 规格**（引用 Badge 组件规范）：高度 16px，padding 0 6px，`border-radius: 9999px`（pill），字号 11px / 600，`line-height: 1.2`。

| Badge 颜色 | 背景 | 文字 | 适用场景 |
|-----------|------|------|---------|
| Brand | `Brand/Teal/500` | `Neutral/0` | 付费功能、Pro 标记 |
| Neutral | `Neutral/200` | `Neutral/700` | 新功能、一般标记 |

Badge 与标题在同一行内 flex 排列，`align-items: center`，间距 `--space-inline-xs`。

**中性操作按钮规格**：

| 按钮 | 背景 | 边框 | 文字 |
|------|------|------|------|
| 默认（outlined） | `Neutral/0` | `Neutral/300` | `Neutral/700` |
| 主要（filled） | `Brand/Teal/500` | — | `Neutral/0` |

按钮 hover：默认变 `Neutral/100` 底 + `Neutral/400` 边框；主要变 `Brand/Teal/600`。

---

## 通知提示组件（Toast）

> 统一组件，不区分 Toast / Notification。轻量级操作反馈，顶部居中出现，自动消失。

### 内容层级

| 层级 | 结构 | 消失方式 |
|------|------|---------|
| **简版** | 图标 + 文字 | 自动 3s |
| **带操作版** | 图标 + 文字 + 操作按钮 + 关闭按钮 | 自动 5s + × 手动关闭 |

### 结构与尺寸

| 属性 | 值 | Token |
|------|---|-------|
| 位置 | 顶部居中，距顶 24px | — |
| 宽度 | 内容自适应，最大 420px | — |
| 内边距 | 12px 16px | `--space-inset-sm` / `--space-inset-md` |
| 圆角 | 8px | `radius-s` |
| 背景 | `Neutral/900` @ 90% 不透明 | `rgba(33,37,41,0.9)` |
| 阴影 | `Shadow/M` | — |
| 图标尺寸 | 20px（IconPark · filled 主题） | — |
| 图标与文字间距 | 8px | `--space-inline-xs` |
| 文字字号 | 16px / 400 | `--ui-text-h3` |
| 文字颜色 | `Neutral/0` | `#FFFFFF` |
| 文案长度 | 单行，不超过 20 个汉字 | — |

### 语义变体 · 图标颜色

| 变体 | 图标色 Token | Hex |
|------|------------|-----|
| **Success** | `Status/Green/500` | `#4DA852` |
| **Error** | `Status/Red/600` | `#C0192A` |
| **Warning** | `Status/Orange/500` | `#F48A29` |
| **Info** | `Brand/Blue/400` | `#379FB4` |

### 行为规则

- 简版：自动 3s 消失，无关闭按钮
- 带操作版：自动 5s 消失，右侧有 × 按钮可提前关闭
- 多条同时触发：替换策略，始终只显示最新一条
- 入场动效：fade + translateY(-8px)，200ms ease-out
- 离场动效：fade + translateY(-8px)，150ms ease-in

### 带操作版元素规格

| 元素 | 规格 | Token |
|------|------|-------|
| 操作文字颜色 | `Brand/Blue/300` | `#5BB8C7` |
| 操作字号 | 16px / 400，与正文一致 | — |
| 操作与正文间距 | 20px | — |
| 操作 Hover | opacity 0.75 | — |
| 分割线 | 1px / 16px 高 / rgba(255,255,255,0.15) | — |
| 关闭按钮容器 | 20×20px，`radius-xxs`（4px） | — |
| 关闭图标 | 16px，IconPark · Close（outline） | — |
| 关闭图标默认色 | `Neutral/500` | `#ADB5BD` |
| 关闭 Hover 背景 | rgba(255,255,255,0.12) | — |

---

## 加载指示器组件（Spinner）

> 操作等待的视觉反馈。SVG 弧形，`stroke-linecap: round`，顺时针旋转，单色 `Brand/Blue/600`。

### 尺寸规格

| 尺寸 | 用途 | SVG 尺寸 | viewBox | 半径 | 描边宽度 | dasharray |
|------|------|---------|---------|------|---------|-----------|
| **Button（参考）** | 按钮 Loading 态，见 Button 组件 | 12–18px | `0 0 27 27` | 11 | 2 | `52 18` |
| **Medium** | 卡片局部加载、区块内数据刷新、列表行内反馈 | 24px | `0 0 27 27` | 11 | 2 | `52 18` |
| **Large** | 页面区块整体加载 | 40px | `0 0 40 40` | 16.5 | 3 | `78 26` |

### 颜色

| 场景 | 弧色 | Token |
|------|------|-------|
| 常规（浅色背景） | `#106F8C` | `Brand/Blue/600` |
| 按钮内（深色背景） | `#FFFFFF` | `Neutral/0` |
| 按钮内（浅色背景） | `#212529` | `Neutral/900` |

轨道色：弧色 @ 35% 不透明（`rgba(…, 0.35)`）；无独立 token。

### 动效

- `animation: spin 0.8s linear infinite`
- 弧段从 12 点方向起始（`transform="rotate(-90)"`）

### 使用规则

- 没有全屏遮罩 Loading；需要时用 Large Spinner 居中于对应区块。
- Medium Spinner 可配合「正在加载…」文字提示，文字颜色 `Neutral/600`，字号 13px。
- Large Spinner 可配合单行或双行辅助文字，字号 14px，`Neutral/600`，居中对齐。

---

## 骨架屏组件（Skeleton）

> 内容加载期间的占位形态，用结构轮廓代替真实数据，减少视觉跳动感。仅用于**首屏数据拉取**或**整块内容替换**；局部操作反馈使用 Spinner。

### 基础形态

| 类型 | 形状 | 圆角 | 用途 |
|------|------|------|------|
| 文本行（Line） | 矩形条 | 2px | 标题、正文、元信息等文字内容占位 |
| 图片块（Image） | 矩形块 | `Radius/S`（8px） | 封面图、配图区域占位 |
| 卡片底座（Card） | 矩形块 | `Radius/XXS`（4px） | 整卡或区块区域占位 |
| 按钮占位（Button） | 矩形条 | 2px | 操作行按钮占位 |
| 头像（Avatar） | 圆形 | 50% | 用户头像占位 |

### 动效

| 属性 | 值 |
|------|----|
| 动画类型 | shimmer（光扫过） |
| 基础色 | `Neutral/200` · `#E9ECEF` |
| 高光色 | `Neutral/100` · `#F8F9FA` |
| 渐变方向 | 90deg（从左到右） |
| 渐变比例 | 基础 25%、高光 12%、基础 63%（长跨度） |
| background-size | `400% 100%` |
| 动画时长 | 1.4s ease infinite |
| keyframe | `100% 50% → 0% 50%` |

CSS 实现：

```css
@keyframes skArco {
  0%   { background-position: 100% 50%; }
  100% { background-position:   0% 50%; }
}
.sk--shimmer {
  background: linear-gradient(90deg,
    var(--neutral-200) 25%,
    var(--neutral-100) 37%,
    var(--neutral-200) 63%);
  background-size: 400% 100%;
  animation: skArco 1.4s ease infinite;
}
```

### 颜色 Token

| Token | Hex | 用途 |
|-------|-----|------|
| `Neutral/200` | `#E9ECEF` | 骨架基础色 |
| `Neutral/100` | `#F8F9FA` | shimmer 高光色 |

### 场景示例

**今日速递 · 论文卡片**：每张卡片包含元信息行（60% 宽）、两行标题（100%）、译文行（60%）、AI 摘要块（64px 高）、底部操作行（右对齐 25% 宽）。

**全景结构 · 右侧详情面板**（宽 320px）：顶部标题 + 简介（2 行），趋势区（两个 flex:1 指标块 + 60px 图表占位），文献区（3 条文献各 2 行），团队区（3 人各含头像圆 + 2 行文字）。

### Skeleton vs Spinner 选择依据

| 维度 | Skeleton | Spinner |
|------|----------|---------|
| 适用场景 | 首屏整块内容加载、有明确布局结构 | 局部操作反馈、无固定布局 |
| 内容可预知性 | 可预知（有模板） | 不可预知 |
| 视觉冲击 | 低（保持页面结构） | 中（圆形动态） |

### 使用规则

- 骨架块宽高应贴近真实内容，不要用通栏矩形代替细小图标。
- shimmer 动画全页同步，不允许各块错位播放。
- 深色主题下，基础色替换为对应深色 token，高光色相应调整，动效参数不变。
- 不在 Skeleton 上叠加 Spinner；二者互斥。

---

## 复选框组件（Checkbox）

> 图标来源：IconPark 官方图标库（`@icon-park/svg`）  
> 尺寸：仅 Medium 一个尺寸（产品表单场景较少，无需多尺寸）

### 尺寸规格

| 属性 | 值 | Token |
|------|---|-------|
| 控件尺寸（Medium） | 16 × 16px | — |
| 圆角 | 4px | `radius-xxs` |
| 图标尺寸 | 10px | — |
| 描边宽度 | 1.5px inside | — |
| 控件 ↔ 标签间距 | 8px | `--space-inline-xs` |
| 标签字号 | 14px / 行高 1.5 | `--ui-text-body` |

### 状态规格

Active 色（描边、背景）跟随当前产品主题色，不在组件层单独定义 Blue / Teal 两套。

| 状态 | 描边 | 背景 | 图标 |
|------|------|------|------|
| Unchecked · Default | `Neutral/200`（`#E9ECEF`） | `Neutral/0`（`#FFFFFF`） | — |
| Unchecked · Hover | 主题色 | `Neutral/0`（`#FFFFFF`） | — |
| Checked · Default | 主题色 | 主题色 | IconPark · Check · `Neutral/0` |
| Checked · Hover | 主题色 | 主题色 + 叠 `rgba(255,255,255,0.14)` | IconPark · Check · `Neutral/0` |
| Indeterminate · Default | 主题色 | 主题色 | IconPark · Minus · `Neutral/0` |
| Indeterminate · Hover | 同 Checked · Hover | 同 Checked · Hover | IconPark · Minus · `Neutral/0` |
| Disabled（任意态） | — | — | 整体 `opacity: 0.5`，不响应 hover |

> Hover 叠层实现同 Button 规则：`::before` 伪元素叠加 `rgba(255,255,255,0.14)`，不切换颜色值。

### 图标

| 状态 | IconPark 图标名 | viewBox | path |
|------|--------------|---------|------|
| Checked | `Check` | `0 0 48 48` | `M43 11L16.875 37L5 25.1818` |
| Indeterminate | `Minus` | `0 0 48 48` | `M10.5 24L38.5 24` |

### 动效

- 勾选 / 取消：`--duration-fast`（150ms）+ `--easing-enter`（ease-out）
- 图标入场：scale 0.7→1 + fade；离场：fade

### Label 规格

| 属性 | 值 |
|------|----|
| 字号 | 14px |
| 字色（正常） | `Neutral/900`（`#212529`） |
| 字色（Disabled） | 随整体 `opacity: 0.5` |
| 行高 | 1.5 |
| 对齐 | 单行：与控件垂直居中；多行：顶部对齐（`align-items: flex-start`） |

### 内部结构

```
CheckboxItem（横向 Flex，align-items: center）
├── input[type="checkbox"]（视觉隐藏，保留键盘焦点）
├── Visual Box（position: relative，16×16）
│   ├── ::before（Hover 叠层）
│   └── Icon（Check / Minus SVG，动效入场）
└── [Optional] Label
```

### 组合使用：Checkbox Group

| 排列方式 | 间距 | Token |
|---------|------|-------|
| 垂直排列 | 8px | `--space-stack-xs` |
| 水平排列 | 16px | `--space-inline-md` |

- 全选控制：子项部分选中时，父级 Checkbox 显示 Indeterminate 状态

### 使用规则

- 标签文字超出一行时，控件与标签顶部对齐（`align-items: flex-start`）
- 子项部分选中时，父级 Checkbox 使用 Indeterminate 状态
- 无可见标签时，必须提供 `aria-label` 保证无障碍访问
- 单独一个 Checkbox 如果只是用来开关某个功能，优先换成 Toggle
- 禁止在无任何说明的情况下单独使用无标签 Checkbox

---

## 单选按钮组件（Radio）

### 概述

圆形单选控件，同组内互斥。选中态为主题色实心圆 + 白色内圆（donut 样式），悬停时外部显示浅色 halo 圆环。

### 尺寸规格

| 属性 | 值 | Token |
|------|---|-------|
| 控件尺寸（Medium） | 16 × 16px，border-radius: 50% | — |
| 内圆直径 | 7px | — |
| 描边宽度 | 1.5px | — |
| Hover halo 扩散半径 | 5px（box-shadow spread） | — |
| 控件 ↔ 标签间距 | 8px | `--space-inline-xs` |
| 标签字号 | 14px / 行高 1.5 | `--ui-text-body` |

### 状态规格

Active 色（描边、背景、halo）跟随当前产品主题色，不在组件层单独定义 Blue / Teal 两套。

| 状态 | 外圈描边 | 外圈背景 | 内圆 | Halo |
|------|---------|---------|------|------|
| Unselected · Default | `Neutral/200` | `Neutral/0` | — | — |
| Unselected · Hover | 主题色 | `Neutral/0` | — | 主题色 12% opacity · 5px |
| Selected · Default | 主题色 | 主题色 | `Neutral/0` · 7px | — |
| Selected · Hover | 主题色 | 主题色 | `Neutral/0` · 7px | 主题色 12% opacity · 5px |
| Disabled（任意态） | 同对应态 | 同对应态 | 同对应态 | 无 halo，整体 opacity: 0.5 |

### 动效

| 动作 | 时长 | 缓动 |
|------|------|------|
| 选中 / 取消选中 | `--duration-fast` 150ms | `--easing-enter` ease-out |

过渡属性：`border-color`、`background`、`box-shadow`。

### 内部结构

```
RadioItem（横向 Flex，align-items: center）
├── input[type="radio"]（视觉隐藏，保留键盘焦点）
├── Visual Circle（position: relative，16×16，border-radius: 50%）
│   └── Inner Dot（7×7，border-radius: 50%，selected 时显示白色）
└── [Optional] Label
```

### 组合使用：Radio Group

| 排列方式 | 间距 | Token |
|---------|------|-------|
| 垂直排列 | 8px | `--space-stack-xs` |
| 水平排列 | 16px | `--space-inline-md` |

### 使用规则

- Radio 必须成组使用，同组内选项互斥
- 同组选项数量建议 2–5 个；超过 5 个时考虑改用 Select
- 标签文字超出一行时，控件与标签顶部对齐（`align-items: flex-start`，控件 `margin-top: 1px`）
- 禁止单独使用一个 Radio，无意义且用户无法取消选中
- 选项之间不是互斥关系时，用 Checkbox 而非 Radio

---

## 切换开关组件（Toggle）

### 概述

布尔开关，操作即时生效。操作需要服务端确认时，点击后进入 Loading 状态（Thumb 显示转圈），等待结果后再更新为最终态。

### 尺寸规格

| 属性 | 值 | Token |
|------|---|-------|
| Track 尺寸 | 32 × 18px，border-radius: 9999px | — |
| Thumb 尺寸 | 14 × 14px，border-radius: 50% | — |
| Thumb 内边距 | 上下左右各 2px | — |
| Thumb 位移（On） | translateX(14px)（= Track 宽 − Track 高） | — |
| Loading spinner 尺寸 | 8px，border 1.5px | — |
| 控件 ↔ 标签间距 | 8px | `--space-inline-xs` |
| Group 垂直间距 | 8px | `--space-stack-xs` |
| 标签字号 | 14px / 行高 1.5 | `--ui-text-body` |

### 状态规格

Active 色跟随当前产品主题色，不在组件层单独定义 Blue / Teal 两套。

| 状态 | Track | Thumb | 说明 |
|------|-------|-------|------|
| Off · Default | `Neutral/400` | `Neutral/0` | — |
| On · Default | 主题色 | `Neutral/0` | — |
| Off · Loading | `Neutral/400` | `Neutral/0` + 转圈 | Spinner 弧色 = `Neutral/400`，不可点击 |
| On · Loading | 主题色 | `Neutral/0` + 转圈 | Spinner 弧色 = 主题色，不可点击 |
| Disabled（任意态） | 同对应态 | `Neutral/0` | 整体 opacity: 0.5，不响应交互 |

### 动效

| 动作 | 时长 | 缓动 | 属性 |
|------|------|------|------|
| Thumb 位移 | `--duration-fast` 150ms | `--easing-enter` ease-out | transform: translateX |
| Track 颜色切换 | `--duration-fast` 150ms | `--easing-enter` ease-out | background |
| Loading Spinner 旋转 | 600ms | linear infinite | transform: rotate |

### 内部结构

```
ToggleItem（横向 Flex，align-items: center）
├── input[type="checkbox"]（视觉隐藏，保留键盘焦点）
├── Track（32×18，border-radius: 9999px，position: relative）
│   └── Thumb（14×14，position: absolute，top: 2px，left: 2px）
│       └── [Loading] Spinner（8×8，CSS border 旋转动画）
└── [Optional] Label
```

### 使用规则

- 用于独立的布尔开关（开/关），操作即时生效或有明确的异步反馈
- 操作需服务端确认时，点击后立即进入 Loading，等待结果后再更新最终态
- 标签描述功能本身的含义，而非"开关"动作（用「每日推送」，而非「开启每日推送」）
- 不用于多选场景，多选用 Checkbox
- 不用于需要「提交」才生效的表单项，用 Checkbox 代替
- 不在同一组内放置多个互斥的 Toggle，互斥场景用 Radio

---

## 分割线组件（Divider）

### 概述

三种变体：Plain 纯水平线、Section 带标签分割线、Vertical 垂直行内分隔线。

### 变体规格

#### Plain · 纯线条

| 属性 | 值 | Token |
|------|---|-------|
| 高度 | 1px | — |
| 颜色 | #E9ECEF | `Neutral/200` |
| 外边距 | 由父容器控制，无内置间距 | — |

#### Section · 带标签分割线

两侧线条夹住居中标签，区分性质不同的内容区段（如主推 vs 补充推荐）。源自 AcaFlow 产品实际用法。

| 属性 | Blue 主题 | Teal 主题 | Neutral | Token |
|------|----------|----------|---------|-------|
| 线条高度 | 1px | 1px | 1px | — |
| 线条颜色 | `Brand/Blue/500` @ 35% opacity | `Brand/Teal/500` @ 35% opacity | `Neutral/300` | — |
| 标签颜色 | `Brand/Blue/500` | `Brand/Teal/500` | `Neutral/600` | — |
| 标签字号 | 12px / 500 / letter-spacing 0.04em | | | `--ui-text-label` |
| 线 ↔ 标签间距 | 8px | | | `--space-inline-xs` |
| 上下外边距 | 4px（产品对齐值） | | | — |

主题色版（Blue / Teal）跟随当前产品线；无品牌色的通用场景使用 Neutral 版。

#### Vertical · 垂直分割线

| 属性 | 值 | Token |
|------|---|-------|
| 宽度 | 1px | — |
| 颜色 | #E9ECEF | `Neutral/200` |
| 高度 | `align-self: stretch`（随父容器）/ 固定 12px / 固定 16px | — |

- `stretch`：用于容器内按钮组或标签组，随行高自动拉伸
- `12px`：行内元数据文字之间（期刊名 / 日期 / IF 等）
- `16px`：工具栏按钮组之间

### 内部结构

```
Plain
└── <hr> 或 <div>，height: 1px，background: Neutral/200

Section
└── <div>（flex，align-items: center，gap: 8px，margin: 4px 0）
    ├── <span>（flex:1，height:1px，线条色）
    ├── <span>（标签文字）
    └── <span>（flex:1，height:1px，线条色）

Vertical
└── <span>（display:inline-block，width:1px，background:Neutral/200）
```

### 使用规则

- Plain 用于区分内容区块，外边距由父容器统一控制
- Section 带标签变体用于区分性质不同的内容区段，标签保持简短（2–6 字）
- Section 主题色版（Blue / Teal）跟随当前产品线；无品牌色的通用场景用 Neutral 版
- Vertical 用于行内元素之间的轻量分隔；固定高度版用于文字行内，stretch 版用于容器内按钮组或标签组
- 不用分割线代替间距；有足够的 margin / padding 时无需额外加线
- 不在列表末尾加分割线，最后一项下方不需要线条

---

## 进度条组件（Progress）

### 概述

Linear 水平进度条，单一尺寸（4px 高）。两种状态：Determinate 用于能获取具体进度值的场景，Indeterminate 用于进度无法量化的场景（如 AI 推理、思考过程）。

### 尺寸规格

| 属性 | 值 | Token |
|------|---|-------|
| 轨道高度 | 4px | — |
| 圆角 | 9999px | — |
| 轨道颜色 | #E9ECEF | `Neutral/200` |
| 填充颜色 | 主题色（跟随产品线） | `Brand/Blue/500` / `Brand/Teal/500` |
| 标签字号 | 12px / 500 | `--ui-text-label` |
| 标签颜色 | #6C757D | `Neutral/600` |
| 标签 ↔ 轨道间距 | 6px | — |

### 状态

| 状态 | 说明 | 百分比标签 |
|------|------|-----------|
| Determinate | 已知进度，填充宽度 = 轨道宽度 × 百分比 | 可选 |
| Indeterminate | 未知进度，一段亮色块（宽 40%）持续滑动 | 禁止显示 |

### 动效

| 状态 | 动效 | 时长 / 缓动 |
|------|------|------------|
| Determinate 进度变化 | `width` transition | 400ms / ease-out |
| Indeterminate 滑块 | `translateX(-100%)` → `translateX(300%)` | 1.4s / ease-in-out / infinite |

### 内部结构

```
pg-wrap（可选，flex column，gap 6px）
├── pg-header（flex，space-between）
│   ├── pg-label（描述文字，可选）
│   └── pg-pct（百分比，Determinate 时可选）
└── pg-track（height 4px，border-radius 9999px，overflow hidden）
    └── pg-fill（Determinate：width = n%）
        或 pg-fill--indeterminate（width 40%，animation pg-slide）
```

### 使用规则

- 能获取到具体进度数值时用 Determinate，可配合百分比标签；进度无法量化时用 Indeterminate
- 填充颜色跟随当前产品线主题色，不在组件层单独硬编码
- 进度完成（100%）后应及时切换为结果状态 UI，不长时间停留在满格进度条
- 不用 Indeterminate 代替 Spinner；Spinner 用于按钮内或极小空间，进度条用于有明确宽度的容器区域
- Indeterminate 状态下不显示百分比数字，两者语义矛盾

---

## 链接组件（Link）

> 参考预览文件：`设计系统/pages/link-preview.html`

### 定义

Link 用于文字流中的跳转入口，区别于 Button（触发操作）。字号继承父级，不单独定义。

### 状态规格

| 状态 | 颜色 Token | Hex | 下划线 |
|------|-----------|-----|-------|
| Default | `Brand/Blue/500` | `#1985A1` | 无 |
| Hover | `Brand/Blue/400` | `#379FB4` | 有（`text-underline-offset: 2px`） |
| Active | `Brand/Blue/300` | `#5BB8C7` | 有 |
| Disabled | Default `opacity: 0.5` | — | 无，`cursor: not-allowed` |

**Hover / Active 实现规则**：与 Button 一致，通过色阶切换颜色值。Brand/Blue 为深色系，Hover 变亮一级、Active 再亮一级。

### 字体

- 字号：继承父级，不单独定义
- 字重：Regular（400），不加粗
- 过渡：`--duration-fast`（150ms）+ `--easing-enter`（ease-out）

### 图标变体

| 变体 | 图标 | 位置 | 间距 | 图标尺寸 |
|------|------|------|------|---------|
| 外链 | `ArrowRightUp`（IconPark） | Trailing（右） | `--space-inline-xs`（8px） | `1em`，跟随父级字号 |
| 引用链接 | `LinkOne`（IconPark） | Leading（左） | `--space-inline-xs`（8px） | `1em`，跟随父级字号 |

### 使用规则

- Link 用于文字流中的跳转，触发操作（新建、删除、提交等）一律使用 Button
- 外链（新标签打开）建议搭配 Trailing `ArrowRightUp` 图标，提示用户
- 不将 Link 单独作为页面主要操作入口，主要操作用 Button
- 深色背景上的 Link 颜色待后续扩展，暂不覆盖
