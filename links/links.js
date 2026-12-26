// 在这里增删链接，分类按钮会根据 category 自动生成。
const links = [
  {
    name: 'GitHub',
    category: '代码',
    description: 'sunnyahh · 代码和项目',
    url: 'https://github.com/sunnyahh'
  },
  {
    name: '博客园',
    category: '博客',
    description: 'sunyingee · 记录和想法',
    url: 'https://www.cnblogs.com/sunyingee/'
  }
];

const search = document.getElementById('search');
const filters = document.querySelector('.filters');
const results = document.getElementById('results');
const count = document.getElementById('count');
const reset = document.getElementById('reset');
const template = document.getElementById('link-template');
let category = '';

for (const value of ['', ...new Set(links.map(link => link.category))]) {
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
  const card = template.content.firstElementChild.cloneNode(true);
  card.href = link.url;
  card.querySelector('.link-card__eyebrow').textContent = link.category;
  card.querySelector('.link-card__handle').textContent = link.name;
  card.querySelector('.link-card__desc').textContent = link.description;
  return card;
}

function render() {
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.value === category));
  }

  const query = search.value.trim().toLowerCase();
  const matches = links.filter(link => {
    if (category && link.category !== category) return false;
    return Object.values(link).some(value => value.toLowerCase().includes(query));
  });

  results.replaceChildren(...matches.map(createCard));
  count.textContent = matches.length ? `共 ${matches.length} 个链接` : '没有匹配的链接，试试其他关键词或分类。';
  reset.hidden = matches.length > 0;
}

search.addEventListener('input', render);
reset.addEventListener('click', () => {
  category = '';
  search.value = '';
  render();
  search.focus();
});
render();
