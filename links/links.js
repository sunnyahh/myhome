// 每行一个入口。mark 为卡片图标文字，aliases 为可选搜索别名。域名直接取自 url。
const links = [
  // AI 工具
  { name: 'DeepSeek', url: 'https://chat.deepseek.com/', category: 'AI 工具', description: '日常问答和代码辅助', mark: 'DS', aliases: 'ds 深度求索' },
  { name: 'ChatGPT', url: 'https://chatgpt.com/', category: 'AI 工具', description: '写作、学习和编程助手', mark: 'GPT', aliases: 'OpenAI' },
  { name: 'Muse', url: 'https://muse.ai/', category: 'AI 工具', description: 'Meta 个人助手，整理资料与处理任务', mark: 'M', aliases: 'Meta' },
  { name: 'Claude', url: 'https://claude.ai/', category: 'AI 工具', description: '长文本阅读和代码协作', mark: 'C', aliases: 'Anthropic' },
  { name: 'Artificial Analysis 模型榜', url: 'https://artificialanalysis.ai/models', category: 'AI 工具', description: '大模型能力与价格对比', mark: 'AA', aliases: 'LLM' },
  { name: 'Artificial Analysis Coding Agents', url: 'https://artificialanalysis.ai/agents/coding-agents', category: 'AI 工具', description: '编程 Agent 评测对比', mark: '>_', aliases: '编程榜' },
  { name: 'Gemini', url: 'https://gemini.google.com/', category: 'AI 工具', description: '多模态问答与资料分析', mark: 'G', aliases: '谷歌' },
  { name: 'OpenRouter', url: 'https://openrouter.ai/', category: 'AI 工具', description: '通过统一 API 调用不同模型', mark: 'OR' },
  { name: 'LMArena', url: 'https://lmarena.ai/', category: 'AI 工具', description: '并排体验和比较模型回答', mark: 'LM', aliases: 'Arena' },

  // 开发学习
  { name: 'GitHub', url: 'https://github.com/sunnyahh', category: '开发学习', description: '我的代码和项目', mark: 'GH', aliases: '代码仓库' },
  { name: '博客园', url: 'https://www.cnblogs.com/sunyingee/', category: '开发学习', description: '记录和想法', mark: '博', aliases: 'cnblogs' },
  { name: 'Hugging Face', url: 'https://huggingface.co/', category: '开发学习', description: '模型、数据集和 Spaces', mark: 'HF', aliases: '抱抱脸' },
  { name: '魔搭 ModelScope', url: 'https://modelscope.cn/', category: '开发学习', description: '国内模型与数据集平台', mark: '魔' },
  { name: 'LangGraph 文档', url: 'https://docs.langchain.com/oss/python/langgraph/overview', category: '开发学习', description: 'Agent 编排官方文档', mark: 'LG' },
  { name: 'arXiv', url: 'https://arxiv.org/', category: '开发学习', description: '论文预印本', mark: 'arX' },
  { name: 'Google Scholar', url: 'https://scholar.google.com/', category: '开发学习', description: '学术论文检索', mark: 'GS', aliases: '谷歌学术' },
  { name: 'Bilibili', url: 'https://www.bilibili.com/', category: '开发学习', description: '课程和技术视频', mark: 'B', aliases: 'B站 哔哩哔哩' },
  { name: '一生一芯', url: 'https://ysyx.oscc.cc/', category: '开发学习', description: '从零开始设计处理器', mark: '芯', aliases: 'ysyx' },
  { name: 'Hugging Face Papers', url: 'https://huggingface.co/papers', category: '开发学习', description: '每日热门 AI 论文', mark: 'HF', aliases: 'Daily Papers' },
  { name: 'Semantic Scholar', url: 'https://www.semanticscholar.org/', category: '开发学习', description: '检索论文与引用关系', mark: 'SS' },
  { name: 'Overleaf', url: 'https://www.overleaf.com/', category: '开发学习', description: '在线协作撰写 LaTeX 论文', mark: 'OL' },
  { name: '中国知网', url: 'https://www.cnki.net/', category: '开发学习', description: '检索中文期刊与学位论文', mark: '知', aliases: 'CNKI' },
  { name: 'Connected Papers', url: 'https://www.connectedpapers.com/', category: '开发学习', description: '用关系图探索相关论文', mark: 'CP' },
  { name: 'ACL Anthology', url: 'https://aclanthology.org/', category: '开发学习', description: '查阅自然语言处理领域论文', mark: 'ACL', aliases: 'NLP' },
  { name: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/', category: '开发学习', description: '生物医学文献检索', mark: 'PM' },
  { name: 'Zotero', url: 'https://www.zotero.org/', category: '开发学习', description: '整理文献和参考书目', mark: 'Z' },
  { name: 'GitHub Trending', url: 'https://github.com/trending', category: '开发学习', description: '发现热门开源项目', mark: 'GH', aliases: '趋势' },
  { name: 'LangChain 文档', url: 'https://docs.langchain.com/', category: '开发学习', description: '大模型应用开发指南', mark: 'LC' },
  { name: 'Ragas', url: 'https://docs.ragas.io/en/stable/', category: '开发学习', description: '评估 RAG 和 Agent 应用', mark: 'R' },
  { name: 'FastAPI', url: 'https://fastapi.tiangolo.com/', category: '开发学习', description: 'Python 后端接口开发文档', mark: 'FA' },
  { name: 'Vue', url: 'https://cn.vuejs.org/', category: '开发学习', description: 'Vue 中文开发指南', mark: 'V' },
  { name: 'MDN', url: 'https://developer.mozilla.org/zh-CN/', category: '开发学习', description: '查询 HTML、CSS 和 JavaScript 用法', mark: 'MDN' },
  { name: 'Linux.do', url: 'https://linux.do/', category: '开发学习', description: '技术交流社区', mark: 'L' },
  { name: '知乎', url: 'https://www.zhihu.com/', category: '开发学习', description: '问答与经验分享', mark: '知' },
  { name: '掘金', url: 'https://juejin.cn/', category: '开发学习', description: '阅读开发者技术文章', mark: '掘' },
  { name: 'V2EX', url: 'https://www.v2ex.com/', category: '开发学习', description: '程序员社区与技术讨论', mark: 'V2' },
  { name: 'Hacker News', url: 'https://news.ycombinator.com/', category: '开发学习', description: '科技新闻与开发者讨论', mark: 'HN' },
  { name: 'YouTube', url: 'https://www.youtube.com/', category: '开发学习', description: '技术讲座、教程与视频', mark: 'YT', aliases: '油管' },

  // 刷题求职
  { name: '力扣', url: 'https://leetcode.cn/', category: '刷题求职', description: '算法刷题', mark: '力', aliases: 'lc leetcode' },
  { name: '代码随想录 Hot100', url: 'https://programmercarl.com/hot100/', category: '刷题求职', description: 'Hot100 题解与刷题路线', mark: '100', aliases: '卡哥' },
  { name: '卡码网', url: 'https://kamacoder.com/', category: '刷题求职', description: 'ACM 输入输出模式练习', mark: '卡', aliases: 'KamaCoder' },
  { name: 'CodeTop', url: 'https://codetop.cc/home', category: '刷题求职', description: '大厂高频面试题', mark: 'CT' },
  { name: '牛客', url: 'https://www.nowcoder.com/', category: '刷题求职', description: '笔试、面经和求职信息', mark: '牛' },
  { name: 'BOSS直聘', url: 'https://www.zhipin.com/', category: '刷题求职', description: '实习和工作机会', mark: 'B' },
  { name: '实习僧', url: 'https://www.shixiseng.com/', category: '刷题求职', description: '实习岗位检索', mark: '实' },
  { name: '力扣 Hot 100', url: 'https://leetcode.cn/studyplan/top-100-liked/', category: '刷题求职', description: '力扣官方热题学习计划', mark: 'LC', aliases: 'hot100' },
  { name: '代码随想录', url: 'https://programmercarl.com/', category: '刷题求职', description: '按专题学习算法与数据结构', mark: '录' },
  { name: '小林 Coding', url: 'https://www.xiaolincoding.com/', category: '刷题求职', description: '图解计算机基础与面试常考点', mark: '林', aliases: '八股' },
  { name: 'JavaGuide', url: 'https://javaguide.cn/', category: '刷题求职', description: 'Java 后端面试知识整理', mark: 'JG' },
  { name: 'Hello 算法', url: 'https://www.hello-algo.com/', category: '刷题求职', description: '用动画和图解学习算法', mark: '算' },

  // 学校
  { name: '哈工大官网', url: 'https://www.hit.edu.cn/', category: '学校', description: '学校官网', mark: 'HIT', aliases: '哈尔滨工业大学' },
  { name: '哈工大计算学部', url: 'https://computing.hit.edu.cn/main.htm', category: '学校', description: '学部新闻和通知', mark: '计' },
  { name: '研究生教育管理系统', url: 'https://yjsgl.hit.edu.cn/', category: '学校', description: '选课、学籍与培养管理', mark: '研', aliases: '教务系统 哈工大' },
  { name: '哈工大校园门户', url: 'https://i.hit.edu.cn/', category: '学校', description: '校内服务统一入口', mark: '门' },
  { name: '哈工大就业网', url: 'https://career.hit.edu.cn/', category: '学校', description: '招聘、宣讲会和就业手续', mark: '聘' },
  { name: '哈工大邮箱', url: 'https://mail.hit.edu.cn/', category: '学校', description: '学校邮箱入口', mark: '邮' },
  { name: '哈工大云盘', url: 'https://pan.hit.edu.cn/', category: '学校', description: '存储、同步与共享校园文件', mark: '云' },
  { name: '哈工大研究生院', url: 'https://hitgs.hit.edu.cn/', category: '学校', description: '研究生培养、学位与通知公告', mark: '研' },
  { name: '哈工大图书馆', url: 'https://lib.hit.edu.cn/', category: '学校', description: '查询馆藏与电子资源', mark: '书' },
  { name: '哈工大校园 VPN', url: 'https://ca.hit.edu.cn/wlap/VPNfw1.htm', category: '学校', description: '校外访问指南与客户端下载', mark: 'VPN' },
  { name: '哈工大统一身份认证', url: 'https://ids.hit.edu.cn/', category: '学校', description: '登录与管理校园账号', mark: 'ID' },
  { name: '哈工大校园网自助服务', url: 'https://ca.hit.edu.cn/xyw/xywyx.htm', category: '学校', description: '校园网缴费与自助服务指南', mark: '网', aliases: 'WLAN' },

  // 我的服务
  { name: '腾讯云', url: 'https://cloud.tencent.com/', category: '我的服务', description: '域名和云服务管理', mark: '腾' },
  { name: 'EdgeOne 控制台', url: 'https://console.cloud.tencent.com/edgeone', category: '我的服务', description: '个人网站部署管理', mark: 'EO', aliases: 'Pages' },
  { name: 'Gmail', url: 'https://mail.google.com/', category: '我的服务', description: '常用邮箱', mark: 'G', aliases: '谷歌邮箱' },
  { name: 'QQ 邮箱', url: 'https://mail.qq.com/', category: '我的服务', description: 'QQ 邮箱入口', mark: 'QQ' },
  { name: '12306', url: 'https://www.12306.cn/', category: '我的服务', description: '火车票预订', mark: '铁', aliases: '铁路' },
  { name: '阿里云', url: 'https://www.aliyun.com/', category: '我的服务', description: '云计算产品和服务', mark: '阿' },
  { name: 'Cloudflare', url: 'https://dash.cloudflare.com/', category: '我的服务', description: '管理域名、DNS 和站点', mark: 'CF' },
  { name: 'Vercel', url: 'https://vercel.com/', category: '我的服务', description: '前端项目托管与部署', mark: 'V' },
  { name: 'Docker Hub', url: 'https://hub.docker.com/', category: '我的服务', description: '搜索和管理容器镜像', mark: 'DH' },
  { name: 'AutoDL', url: 'https://www.autodl.com/', category: '我的服务', description: '租用 GPU 算力', mark: 'DL' },
  { name: '硅基流动', url: 'https://siliconflow.cn/', category: '我的服务', description: '模型推理与 API 服务', mark: '硅', aliases: 'SiliconFlow' },
  { name: '腾讯文档', url: 'https://docs.qq.com/', category: '我的服务', description: '在线文档和协作表格', mark: '文' },
  { name: '飞书', url: 'https://www.feishu.cn/', category: '我的服务', description: '团队沟通和文档协作', mark: '飞' },
  { name: 'Notion', url: 'https://www.notion.so/', category: '我的服务', description: '笔记、知识库与任务管理', mark: 'N' },
  { name: 'DeepL', url: 'https://www.deepl.com/translator', category: '我的服务', description: '多语言文本翻译', mark: 'DL' },
  { name: 'Excalidraw', url: 'https://excalidraw.com/', category: '我的服务', description: '绘制手绘风格架构图', mark: 'EX' },
  { name: 'draw.io', url: 'https://app.diagrams.net/', category: '我的服务', description: '在线绘制流程图与系统图', mark: 'DI' },
  { name: 'iLovePDF', url: 'https://www.ilovepdf.com/zh-cn', category: '我的服务', description: 'PDF 合并、拆分和格式转换', mark: 'PDF' },
  { name: 'JSON.cn', url: 'https://www.json.cn/', category: '我的服务', description: '格式化和检查 JSON 数据', mark: '{}' },
  { name: '小红书', url: 'https://www.xiaohongshu.com/', category: '我的服务', description: '生活记录与经验分享', mark: '红', aliases: '小红薯' }
];

const search = document.getElementById('search');
const filters = document.querySelector('.filters');
const results = document.getElementById('results');
const count = document.getElementById('count');
const reset = document.getElementById('reset');
const order = document.getElementById('order');
const template = document.getElementById('link-template');
const categories = ['AI 工具', '开发学习', '刷题求职', '学校', '我的服务'];
let category = '';

function loadList(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // 禁用本地存储时仍可在本页使用。
  }
}

const favorites = new Set(loadList('sunying.stars'));
let recent = loadList('sunying.recent');

for (const value of ['', ...categories]) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn';
  button.value = value;
  button.textContent = value || '全部';
  button.addEventListener('click', () => {
    category = value;
    render();
  });
  filters.append(button);
}

function createCard(link) {
  const item = template.content.firstElementChild.cloneNode(true);
  const card = item.querySelector('a');
  const star = item.querySelector('.star');
  item.dataset.category = link.category;
  card.href = link.url;
  card.querySelector('.category').textContent = link.category;
  card.querySelector('.monogram').textContent = link.mark;
  card.querySelector('.card-name').textContent = link.name;
  card.querySelector('.summary').textContent = link.description;
  const domain = card.querySelector('.domain');
  card.hostname.split('.').forEach((part, index) => {
    if (index) domain.append(document.createElement('wbr'), '.');
    domain.append(part);
  });
  card.addEventListener('click', () => {
    recent = [link.url, ...recent.filter(url => url !== link.url)].slice(0, 12);
    saveList('sunying.recent', recent);
  });

  star.setAttribute('aria-label', '收藏 ' + link.name);
  star.setAttribute('aria-pressed', String(favorites.has(link.url)));
  star.addEventListener('click', event => {
    if (!favorites.delete(link.url)) favorites.add(link.url);
    saveList('sunying.stars', [...favorites]);
    star.setAttribute('aria-pressed', String(favorites.has(link.url)));
    if (order.value !== 'stars') return;
    render();
    star.focus({ preventScroll: event.detail > 0 });
  });
  return item;
}

const entries = links.map(link => ({
  ...link,
  item: createCard(link),
  keywords: [link.name, link.category, link.description, link.url, link.aliases]
    .join(' ').toLowerCase().replace(/\s+/g, '')
}));

function priority(link) {
  if (order.value === 'stars') return Number(favorites.has(link.url));
  if (order.value === 'recent') {
    const index = recent.indexOf(link.url);
    return index < 0 ? 0 : recent.length - index;
  }
  return 0;
}

function render() {
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.value === category));
  }

  const query = search.value.toLowerCase().replace(/\s+/g, '');
  const matches = entries.filter(link =>
    (!category || link.category === category) && link.keywords.includes(query)
  );
  matches.sort((a, b) => priority(b) - priority(a));
  results.replaceChildren(...matches.map(link => link.item));
  count.textContent = matches.length ? `共 ${matches.length} 个链接` : '没有匹配的链接';
  reset.hidden = matches.length > 0;
}

document.addEventListener('keydown', event => {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || event.target === search) return;
  event.preventDefault();
  search.focus();
});
search.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing && search.value.trim()) results.querySelector('a')?.click();
});
search.addEventListener('input', render);
order.addEventListener('change', render);
window.addEventListener('focus', () => {
  if (order.value === 'recent') render();
});
reset.addEventListener('click', () => {
  category = '';
  search.value = '';
  render();
  search.focus();
});
render();
