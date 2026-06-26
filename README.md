# ASCII Glitch Ripple Hover Effect

鼠标滑过链接时产生 ASCII 字符故障涟漪效果的 Vue 3 项目。

## 效果预览

深色背景上排列科幻小说书名列表，当鼠标划过书名时，从光标位置向外扩散一圈字符乱码"波纹"，波纹消失后文字恢复原样。

## 原理

### 1. 鼠标定位

将鼠标在元素上的水平位置按比例映射到文本的第 N 个字符。

### 2. 波纹产生

每次鼠标进入或移动，在当前字符位置产生一个"波纹"（记录起始位置和时间戳），多个波纹可同时存在。

### 3. 字符替换

波纹随时间从中心向两侧扩散，范围内的字符按"距中心的距离 + 时间"动态计算索引，从字符池中取出乱码符号替换原文。

字符池包含多种 ASCII 和 Unicode 符号：
```
.,·-─~+:;=*π┐┌┘┴┬╗╔╝╚╬╠╣╩╦║░▒▓█▄▀▌▐■!?&#$@0123456789*
```

### 4. 动画循环

使用 `requestAnimationFrame` 每帧更新，波纹消失后恢复原文。动画期间固定元素宽度防止布局抖动。

## 项目结构

```
src/
├── composables/
│   └── useASCIIShift.ts     # 核心动画逻辑（Composable）
├── components/
│   └── ASCIIGlitchLink.vue  # 故障效果链接组件
├── App.vue                  # 主页面
├── style.css                # 全局样式
└── main.ts                  # 入口
```

## 使用方式

```bash
pnpm install
pnpm dev
```

### ASCIIGlitchLink 组件

```vue
<ASCIIGlitchLink
  href="https://example.com"
  aria-label="链接描述"
  :dur="1000"    <!-- 波纹持续时间（毫秒），默认 600 -->
  :spread="1"    <!-- 波纹扩散范围，默认 0.3 -->
>
  链接文本
</ASCIIGlitchLink>
```

## 参数调节

| 参数 | 作用 | 调大 | 调小 |
|------|------|------|------|
| `WAVE_THRESH` | 波纹中乱码区域的范围 | 更多字符变乱码 | 更少 |
| `ANIM_STEP` | 字符变化速度 | 变化更慢 | 闪烁更快 |
| `dur` | 波纹持续时间 | 波纹更长 | 更快消失 |
| `spread` | 波纹扩散范围 | 扩散更宽 | 更窄 |

## 致谢

效果灵感来自 [Bastien Cornier](https://bastiencornier.com) 的 ASCII Glitch Ripple 实验。
