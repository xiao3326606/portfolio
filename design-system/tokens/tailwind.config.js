/** @type {import('tailwindcss').Config} */
// 知本 Design System V1 — 自动提取自 Figma
// Figma 文件: LKS0VB3nbDu6s98eD90dDW
// 最后同步: 2026-02-27

module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // ─── 字体 ────────────────────────────────────────────────
      fontFamily: {
        sans: ['"Alibaba PuHuiTi"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
        serif: ['"Source Han Serif"', '"Noto Serif SC"', 'serif'],
      },

      // ─── 字号 ────────────────────────────────────────────────
      // 12(辅助/侧边栏) · 13(正文小) · 14(正文/按钮) · 15(正文)
      // 16(信息组标题) · 18(标题) · 20(页面级标题) · 24(弹窗标题)
      // 28/30/32/36(大标题)
      fontSize: {
        'xs':   ['12px', { lineHeight: '16.5px' }],
        'sm':   ['13px', { lineHeight: '17.8px' }],
        'base': ['14px', { lineHeight: '19.2px' }],
        'md':   ['15px', { lineHeight: '20.6px' }],
        'lg':   ['16px', { lineHeight: '22px' }],
        'xl':   ['18px', { lineHeight: '24.7px' }],
        '2xl':  ['20px', { lineHeight: '27.4px' }],
        '3xl':  ['24px', { lineHeight: '32.9px' }],
        '4xl':  ['28px', { lineHeight: '38.4px' }],
        '5xl':  ['30px', { lineHeight: '41.2px' }],
        '6xl':  ['32px', { lineHeight: '43.9px' }],
        '7xl':  ['36px', { lineHeight: '49.4px' }],
      },

      // ─── 字重 ────────────────────────────────────────────────
      fontWeight: {
        normal: '400',
        medium: '500',
        bold:   '700',
      },

      // ─── 颜色 ────────────────────────────────────────────────
      colors: {
        // 主色 · 普鲁士蓝-松石青 (Primary — 10 steps)
        brand: {
          900: '#00334D',
          800: '#044562',
          700: '#095A77',
          600: '#106F8C',
          500: '#1985A1', // base
          400: '#379FB4',
          300: '#5BB8C7',
          200: '#84D1D9',
          100: '#B3E8EC',
          50:  '#E8FEFF',
        },

        // 辅助色 · 深松石青绿 (Supporting Teal — 8 steps)
        teal: {
          900: '#163239',
          800: '#0E3F47',
          700: '#13505B',
          600: '#2B727C',
          500: '#4D969D',
          400: '#77BABD',
          300: '#ABDDDE',
          50:  '#F7FBFB',
        },

        // 辅助色 · 琥珀金 (Supporting Amber — 10 steps)
        amber: {
          900: '#4D2A00',
          800: '#794906',
          700: '#A66D11',
          600: '#D29420',
          500: '#FFBE33', // base
          400: '#FFCF57',
          300: '#FFDE7B',
          200: '#FFEAA0',
          100: '#FFF4C4',
          50:  '#FFFCE8',
        },

        // 功能色 · 成功 (Success Green — 10 steps)
        success: {
          900: '#004D0E',
          800: '#0B6319',
          700: '#1C7A27',
          600: '#32913A',
          500: '#4DA852', // base
          400: '#66B967',
          300: '#83CB82',
          200: '#A4DCA1',
          100: '#C6EEC3',
          50:  '#EBFFE8',
        },

        // 功能色 · 危险/错误 (Danger Red — 10 steps)
        danger: {
          900: '#4D000F',
          800: '#730517',
          700: '#9A0D20',
          600: '#C0192A',
          500: '#E72836', // base
          400: '#EC4C51',
          300: '#F17171',
          200: '#F59A97',
          100: '#FAC3BF',
          50:  '#FFEAE8',
        },

        // 功能色 · 警告 (Warning Orange)
        warning: {
          500: '#F48A29',
        },

        // 中性色 · 冷灰 (Neutral Cold Gray — 11 steps)
        // 参考 Notion/Linear 风格: 带极微量蓝绿灰度
        gray: {
          900: '#212529',
          800: '#383E46',
          700: '#495057',
          600: '#6C757D',
          500: '#ADB5BD',
          400: '#CED4DA',
          300: '#DEE2E6',
          200: '#E9ECEF',
          100: '#F8F9FA',
          50:  '#FCFCFC',
          white: '#FFFFFF',
        },
      },

      // ─── 圆角 ────────────────────────────────────────────────
      // 4px  → inline code、表格标签、小按钮
      // 8px  → 标准卡片、下拉菜单、按钮
      // 12px → 视觉重心载体、核心容器
      // 16px → 大型模块、模态框
      // 20px → 特殊强调
      borderRadius: {
        none: '0px',
        sm:   '4px',
        md:   '8px',
        lg:   '12px',
        xl:   '16px',
        '2xl': '20px',
        full:  '9999px',
      },

      // ─── 阴影 ────────────────────────────────────────────────
      // 基色: #163239 (深松石)
      // S  → 基础容器（内容层，"这是内容"）
      // M  → 卡片 Hover、导航菜单、下拉（交互反馈层，"我在操作"）
      // L  → 右侧详情侧边栏、局部对话框（局部决策层）
      // XL → 核心模态框、全屏预览、警示弹窗（全局顶层）
      boxShadow: {
        sm:  '0px 2px 2px -1px rgba(22,50,57,0.08), 0px 1px 2px -1px rgba(22,50,57,0.12)',
        md:  '0px 4px 12px -2px rgba(22,50,57,0.08), 0px 3px 6px -3px rgba(22,50,57,0.12)',
        lg:  '0px 6px 21px -2px rgba(22,50,57,0.12), 0px 4px 9px -3px rgba(22,50,57,0.12)',
        xl:  '0px 9px 44px -2px rgba(24,39,75,0.14), 0px 4px 14px -3px rgba(22,50,57,0.12)',
        none: 'none',
      },
    },
  },
  plugins: [],
};
