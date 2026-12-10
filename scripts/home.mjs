import {esc,articlePath,categoryPath,tagPath} from './components.mjs';

// 首页采用「左侧目录 + 右侧时间流」结构：
// 左侧分类用真实链接指向分类页，脚本可用时拦截点击，在页内过滤 feed。
export function renderHomepage(posts){
  const counts=new Map();
  for(const p of posts) counts.set(p.category,(counts.get(p.category)||0)+1);
  const categories=[...counts.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'zh-Hans-CN'));

  const railItems=[
    `<a href="/" data-filter="" aria-current="page"><span>全部文章</span><span class="n">${posts.length}</span></a>`,
    ...categories.map(([name,n])=>`<a href="${categoryPath(name)}" data-filter="${esc(name)}"><span>${esc(name)}</span><span class="n">${n}</span></a>`)
  ].join('');

  const items=posts.map(p=>`<article class="feed-item" data-cat="${esc(p.category)}"><div class="feed-meta"><span class="cat">${esc(p.category)}</span><time datetime="${esc(p.date)}">${p.date.replaceAll('-','.')}</time><span>${p.minutes} 分钟阅读</span></div><h3><a href="${articlePath(p)}">${esc(p.title)}</a></h3><p class="feed-desc">${esc(p.description)}</p><div class="feed-tags">${p.tags.map(t=>`<a href="${tagPath(t)}">#${esc(t)}</a>`).join('')}</div></article>`).join('');

  return `<div class="feed"><aside class="rail" aria-label="文章目录"><h1 class="rail-title">理解 AI 时代的技术、商业与组织变革</h1><p class="rail-desc">记录 AI 技术、Agent 产品与工具、商业模式和组织管理的研究与实践。</p><div class="rail-group"><p class="rail-label">目录</p><nav class="rail-nav" aria-label="按分类浏览">${railItems}</nav></div><div class="rail-group"><p class="rail-label">订阅与索引</p><div class="rail-links"><a href="/notes/">笔记 · 独立长文</a><a href="/feed.xml">RSS 订阅</a><a href="/topics/">全部标签</a><a href="/about/">关于本站</a><a href="https://github.com/yuyaxiong/yuyaxiong.github.io">GitHub 仓库</a></div></div></aside><section class="feed-main" data-feed aria-labelledby="feed-title"><div class="feed-head"><h2 id="feed-title">最新文章</h2><p class="feed-status" id="feed-status" role="status" aria-live="polite">全部文章：${posts.length} 篇</p></div>${items||'<p class="feed-empty">文章正在整理。</p>'}</section></div>`;
}
