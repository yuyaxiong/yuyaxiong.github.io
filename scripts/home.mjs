import {esc,articlePath,categoryPath,tagPath} from './components.mjs';

// 独立长页：不经 Markdown 管线，原样发布在 /notes/ 下。
// 它们与文章一起进入首页时间流，按日期排序，用「笔记」类型标记区分。
export const NOTES=[
  {
    href:'/notes/muon-explained.html',
    title:'Muon 原理讲解：为什么敢换掉 AdamW',
    desc:'从奇异值与条件数讲起，拆解正交化更新、牛顿-舒尔茨迭代、Moonlight 的三个工程补丁与 K2 的 QK-Clip，含两张示意图。',
    date:'2026-12-09',
    label:'原理讲解'
  },
  {
    href:'/notes/muon-paper.html',
    title:'Muon is Scalable for LLM Training：全文精翻',
    desc:'arXiv:2502.16982 的完整中文译本：正文五节与附录 A–F、10 张表、13 幅原图全部保留，公式与表格编号与原文一致。',
    date:'2026-12-09',
    label:'论文精翻'
  },
  {
    href:'/notes/muon-blog.html',
    title:'Muon: An optimizer for hidden layers in neural networks：全文精翻',
    desc:'Keller Jordan 原始博文的逐段直译，保留作者的第一人称语气、推导过程与全部外部链接。',
    date:'2026-12-09',
    label:'博文精翻'
  }
];

function noteCard(n){
  return `<article class="feed-item note-item" data-cat="笔记"><div class="feed-meta"><span class="cat">笔记</span><time datetime="${esc(n.date)}">${n.date.replaceAll('-','.')}</time><span>${esc(n.label)}</span><span>独立长页</span></div><h3><a href="${esc(n.href)}">${esc(n.title)}</a></h3><p class="feed-desc">${esc(n.desc)}</p><div class="feed-tags"><a href="${esc(n.href)}">阅读长页 ↗</a><a href="/notes/">全部笔记</a></div></article>`;
}

export function renderHomepage(posts){
  const counts=new Map();
  for(const p of posts) counts.set(p.category,(counts.get(p.category)||0)+1);
  const categories=[...counts.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'zh-Hans-CN'));
  const total=posts.length+NOTES.length;

  const railItems=[
    `<a href="/" data-filter="" aria-current="page"><span>全部</span><span class="n">${total}</span></a>`,
    ...categories.map(([name,n])=>`<a href="${categoryPath(name)}" data-filter="${esc(name)}"><span>${esc(name)}</span><span class="n">${n}</span></a>`),
    `<a href="/notes/" data-filter="笔记"><span>笔记</span><span class="n">${NOTES.length}</span></a>`
  ].join('');

  const entries=[
    ...posts.map(p=>({date:p.date,kind:0,html:`<article class="feed-item" data-cat="${esc(p.category)}"><div class="feed-meta"><span class="cat">${esc(p.category)}</span><time datetime="${esc(p.date)}">${p.date.replaceAll('-','.')}</time><span>${p.minutes} 分钟阅读</span></div><h3><a href="${articlePath(p)}">${esc(p.title)}</a></h3><p class="feed-desc">${esc(p.description)}</p><div class="feed-tags">${p.tags.map(t=>`<a href="${tagPath(t)}">#${esc(t)}</a>`).join('')}</div></article>`})),
    ...NOTES.map(n=>({date:n.date,kind:1,html:noteCard(n)}))
  ].sort((a,b)=>b.date.localeCompare(a.date)||a.kind-b.kind);

  const items=entries.map(e=>e.html).join('');

  return `<div class="feed"><aside class="rail" aria-label="文章目录"><h1 class="rail-title">理解 AI 时代的技术、商业与组织变革</h1><p class="rail-desc">记录 AI 技术、Agent 产品与工具、商业模式和组织管理的研究与实践。</p><div class="rail-group"><p class="rail-label">目录</p><nav class="rail-nav" aria-label="按分类浏览">${railItems}</nav></div><div class="rail-group"><p class="rail-label">订阅与索引</p><div class="rail-links"><a href="/feed.xml">RSS 订阅</a><a href="/topics/">全部标签</a><a href="/about/">关于本站</a><a href="https://github.com/yuyaxiong/yuyaxiong.github.io">GitHub 仓库</a></div></div></aside><section class="feed-main" data-feed aria-labelledby="feed-title"><div class="feed-head"><h2 id="feed-title">最新文章</h2><p class="feed-status" id="feed-status" role="status" aria-live="polite">全部：${total} 篇</p></div>${items||'<p class="feed-empty">文章正在整理。</p>'}</section></div>`;
}
