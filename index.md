---
layout: home

hero:
  name: "AI 学习指南"
  text: "零基础搞懂 AI"
  tagline: 公司、模型、工具——免费看完就能跟人聊 AI
  actions:
    - theme: brand
      text: 开始学习
      link: /ai-basics/
    - theme: alt
      text: 牛马AI 教程
      link: /niuma/
---

<style>
/* ===== 全局变量 ===== */
:root {
  --card-bg: #ffffff;
  --card-radius: 12px;
  --card-shadow: 0 2px 12px rgba(0,0,0,0.06);
  --accent: #f59e0b;
  --accent-soft: #fef3c7;
  --text-primary: #1a1a2e;
  --text-secondary: #6b7280;
  --bg-page: #f8f9fa;
}

/* ===== 板块通用 ===== */
.section-wrap {
  max-width: 960px;
  margin: 0 auto;
  padding: 48px 24px;
}

.section-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.section-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 24px;
}

/* ===== AI 能帮你做什么 ===== */
.what-ai-does {
  background: var(--bg-page);
}
.tag-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
}
.tag-card {
  background: var(--card-bg);
  border-radius: var(--card-radius);
  padding: 20px 16px;
  text-align: center;
  box-shadow: var(--card-shadow);
  transition: transform 0.15s;
}
.tag-card:hover {
  transform: translateY(-2px);
}
.tag-icon { font-size: 28px; margin-bottom: 8px; }
.tag-label { font-size: 15px; font-weight: 600; color: var(--text-primary); margin-bottom: 4px; }
.tag-desc { font-size: 13px; color: var(--text-secondary); }

/* ===== 三入口卡片 ===== */
.entry-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}
.entry-card {
  background: var(--card-bg);
  border-radius: var(--card-radius);
  padding: 28px 24px;
  box-shadow: var(--card-shadow);
  border: 1px solid #eee;
  transition: transform 0.15s, box-shadow 0.15s;
  text-decoration: none;
  color: inherit;
  display: block;
}
.entry-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 24px rgba(0,0,0,0.1);
  border-color: var(--accent);
}
.entry-icon { font-size: 36px; margin-bottom: 12px; }
.entry-title { font-size: 18px; font-weight: 700; color: var(--text-primary); margin-bottom: 6px; }
.entry-desc { font-size: 14px; color: var(--text-secondary); line-height: 1.6; }

/* ===== 学习路径 ===== */
.path-wrap {
  background: var(--card-bg);
  border-radius: var(--card-radius);
  padding: 28px 32px;
  box-shadow: var(--card-shadow);
}
.path-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 12px 0;
}
.path-item + .path-item {
  border-top: 1px solid #f0f0f0;
}
.path-num {
  flex-shrink: 0;
  width: 32px; height: 32px;
  background: var(--accent-soft);
  color: #b45309;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
}
.path-content { flex: 1; }
.path-title { font-weight: 600; font-size: 15px; color: var(--text-primary); }
.path-time { font-size: 13px; color: var(--text-secondary); margin-top: 2px; }

/* ===== 个人介绍 ===== */
.about-wrap {
  background: var(--card-bg);
  border-radius: var(--card-radius);
  padding: 32px;
  box-shadow: var(--card-shadow);
}
.about-scenes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 14px;
  margin: 20px 0;
}
.scene-card {
  padding: 16px;
  border-radius: 8px;
  background: var(--bg-page);
  font-size: 14px;
  line-height: 1.6;
}
.scene-emoji { font-size: 22px; margin-bottom: 4px; }
.about-qr {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 20px;
  padding: 16px;
  background: var(--accent-soft);
  border-radius: 8px;
}
.qr-placeholder {
  width: 100px; height: 100px;
  background: #e5e7eb;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #9ca3af;
  text-align: center;
  flex-shrink: 0;
}

/* ===== 付费预告 ===== */
.premium-teaser {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: #fff;
  border-radius: var(--card-radius);
  padding: 36px 32px;
  text-align: center;
}
.premium-teaser h3 {
  font-size: 20px;
  margin-bottom: 8px;
}
.premium-teaser p {
  font-size: 14px;
  color: #9ca3af;
  margin-bottom: 18px;
}
.email-box {
  display: flex;
  gap: 10px;
  justify-content: center;
  max-width: 420px;
  margin: 0 auto;
}
.email-box input {
  flex: 1;
  padding: 10px 14px;
  border-radius: 8px;
  border: none;
  font-size: 14px;
  background: #ffffff15;
  color: #fff;
  border: 1px solid #ffffff20;
}
.email-box input::placeholder { color: #6b7280; }
.email-box button {
  padding: 10px 20px;
  background: var(--accent);
  color: #1a1a2e;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  font-size: 14px;
}
</style>

<!-- ========== AI 能帮你做什么 ========== -->
<section class="what-ai-does">
<div class="section-wrap">

<div class="section-title">AI 到底能帮你做什么？</div>
<div class="section-subtitle">别把 AI 想得太远——它已经能帮你搞定这些日常</div>

<div class="tag-grid">
  <div class="tag-card">
    <div class="tag-icon">📚</div>
    <div class="tag-label">学习辅导</div>
    <div class="tag-desc">数学、外语、编程，AI 就是你的私教</div>
  </div>
  <div class="tag-card">
    <div class="tag-icon">📄</div>
    <div class="tag-label">办公效率</div>
    <div class="tag-desc">写文档、做表格、整 PPT，一句话的事</div>
  </div>
  <div class="tag-card">
    <div class="tag-icon">✏️</div>
    <div class="tag-label">内容创作</div>
    <div class="tag-desc">写作、翻译、生图，想到就能做出来</div>
  </div>
  <div class="tag-card">
    <div class="tag-icon">💻</div>
    <div class="tag-label">编程助手</div>
    <div class="tag-desc">写代码、修 bug、搭网站，零基础也能搞</div>
  </div>
  <div class="tag-card">
    <div class="tag-icon">🧠</div>
    <div class="tag-label">个人助手</div>
    <div class="tag-desc">记忆系统、任务管理、决策辅助</div>
  </div>
</div>

</div>
</section>

<!-- ========== 三个入口卡片 ========== -->
<section>
<div class="section-wrap">

<div class="section-title">从哪里开始？</div>
<div class="section-subtitle">三块内容，按需取用——建议按顺序看</div>

<div class="entry-grid">

<a href="/ai-basics/" class="entry-card">
  <div class="entry-icon">🧠</div>
  <div class="entry-title">AI 常识扫盲</div>
  <div class="entry-desc">认识 10+ 家 AI 公司、15+ 个基础概念，重点拆解 ChatGPT / Claude / DeepSeek / 豆包——公司是谁、模型叫什么、你能用什么工具。</div>
</a>

<a href="/niuma/" class="entry-card">
  <div class="entry-icon">🐮</div>
  <div class="entry-title">牛马AI 教程</div>
  <div class="entry-desc">从安装到进阶使用，一步步教你用好牛马AI。大模型和 CLI 的关系、API 密钥、配置技巧——那些没人告诉你的事全在这。</div>
</a>

<a href="/skills/" class="entry-card">
  <div class="entry-icon">🔧</div>
  <div class="entry-title">Skill 教程</div>
  <div class="entry-desc">Skill 是牛马AI 的技能包。首批 3 个精选 Skill——AI记忆分身、元提示词优化器、问题清晰——每篇都有视频演示。</div>
</a>

</div>
</div>
</section>

<!-- ========== 推荐学习路径 ========== -->
<section style="background: var(--bg-page);">
<div class="section-wrap">

<div class="section-title">📌 推荐学习路径</div>
<div class="section-subtitle">按这个顺序走，30 分钟上手</div>

<div class="path-wrap">
  <div class="path-item">
    <div class="path-num">①</div>
    <div class="path-content">
      <div class="path-title">看 AI 常识 → 认识四家公司和它们的模型</div>
      <div class="path-time">约 5 分钟</div>
    </div>
  </div>
  <div class="path-item">
    <div class="path-num">②</div>
    <div class="path-content">
      <div class="path-title">装牛马AI → 下载安装配置一条龙</div>
      <div class="path-time">约 10 分钟</div>
    </div>
  </div>
  <div class="path-item">
    <div class="path-num">③</div>
    <div class="path-content">
      <div class="path-title">装 Skill → 首批精选 Skill 上手指南</div>
      <div class="path-time">约 15 分钟</div>
    </div>
  </div>
</div>

</div>
</section>

<!-- ========== 个人介绍 ========== -->
<section>
<div class="section-wrap">

<div class="section-title">🙋‍♂️ 张中天的AI学习网站</div>
<div class="section-subtitle">一个普通大学生，用 AI 把这些做成了</div>

<div class="about-wrap">
  <div class="about-scenes">
    <div class="scene-card">
      <div class="scene-emoji">📚</div>
      <strong>学数学建模</strong><br>
      用 AI 当助教，从零到参赛用了 2 个月
    </div>
    <div class="scene-card">
      <div class="scene-emoji">🛠️</div>
      <strong>搭建工具</strong><br>
      不会写代码，靠 AI 一小时做出小程序
    </div>
    <div class="scene-card">
      <div class="scene-emoji">🧠</div>
      <strong>记忆系统</strong><br>
      让 AI 记住我的一切，比笔记好用十倍
    </div>
    <div class="scene-card">
      <div class="scene-emoji">📄</div>
      <strong>文档处理</strong><br>
      Word / Excel 全让 AI 搞定，不再手动排版
    </div>
  </div>

  <div class="about-qr">
    <div class="qr-placeholder">微信二维码<br>（替换为图片）</div>
    <div>
      <strong style="color: #b45309;">扫码加我微信</strong><br>
      <span style="font-size:14px; color:#92400e;">免费交流 AI 用法，一起搞事情</span>
    </div>
  </div>
</div>

</div>
</section>

<!-- ========== 付费预告 ========== -->
<section style="background: var(--bg-page);">
<div class="section-wrap">

  <div class="premium-teaser">
    <h3>🎬 进阶课程 · 即将上线</h3>
    <p>更深入的 AI 应用技巧、专题课程——把 AI 真正用出花来</p>
    <div class="email-box">
      <input type="email" placeholder="输入邮箱，上线第一时间通知你">
      <button>通知我</button>
    </div>
  </div>

</div>
</section>
