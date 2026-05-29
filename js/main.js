const POSTS_PER_PAGE = 5;
let allPosts = [];
let currentFilter = null;
let currentSearch = '';

async function init() {
  // 안전장치: 500ms 안에 로드 안 되면 강제 표시
  const fallback = setTimeout(() => document.body.classList.add('page-loaded'), 500);
  try {
    const res = await fetch('data/posts.json');
    if (!res.ok) throw new Error('posts.json 로드 실패');
    allPosts = await res.json();
    renderFilterTags();
    renderPage(1);
  } catch (err) {
    document.getElementById('post-list').innerHTML =
      '<p style="color:#888;padding:40px 0;">포스트를 불러오지 못했습니다.<br>' +
      'VS Code Live Server로 열어주세요.</p>';
    console.error(err);
  } finally {
    clearTimeout(fallback);
    document.body.classList.add('page-loaded');
  }
}

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-');
  return `${y}.${m}.${d}`;
}

function filteredPosts() {
  let posts = allPosts;
  if (currentFilter) posts = posts.filter(p => p.category === currentFilter);
  if (currentSearch) {
    const q = currentSearch.toLowerCase();
    posts = posts.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }
  return posts;
}

function setSearch(query) {
  currentSearch = query.trim();
  renderPage(1);
}

function renderFilterTags() {
  const categories = ['전체', ...new Set(allPosts.map(p => p.category))];
  document.getElementById('filter-tags').innerHTML = categories.map(cat => {
    const isActive = cat === '전체' ? !currentFilter : currentFilter === cat;
    return `<button class="filter-tag${isActive ? ' active' : ''}"
                    onclick="setFilter(${cat === '전체' ? 'null' : `'${cat}'`})">${cat}</button>`;
  }).join('');
}

function setFilter(cat) {
  currentFilter = cat;
  renderFilterTags();
  renderPage(1);
}

function postCardHTML(post) {
  return `
    <article class="post-card">
      <a href="posts/${post.slug}.html" class="post-card-link">
        <div class="post-card-body">
          <span class="post-tag">${post.category}</span>
          <h2 class="post-title"><span class="post-title-text">${post.title}</span></h2>
          <p class="post-excerpt">${post.excerpt}</p>
          <time class="post-date" datetime="${post.date}">${formatDate(post.date)}</time>
        </div>
        ${post.thumbnail ? `
        <div class="post-card-thumb">
          <img src="${post.thumbnail}" alt="${post.title} 썸네일"
               onerror="this.parentElement.remove()">
        </div>` : ''}
      </a>
    </article>
  `;
}

function renderPage(page) {
  const posts = filteredPosts();
  const start = (page - 1) * POSTS_PER_PAGE;
  const slice = posts.slice(start, start + POSTS_PER_PAGE);

  document.getElementById('post-list').innerHTML = slice.length
    ? slice.map(postCardHTML).join('')
    : '<p style="color:#888;padding:40px 0;">검색 결과가 없습니다.</p>';

  renderPagination(page, posts.length);

  if (page > 1) {
    document.getElementById('post-list-section').scrollIntoView({ behavior: 'smooth' });
  }
}

function renderPagination(currentPage, totalCount) {
  const totalPages = Math.ceil(totalCount / POSTS_PER_PAGE);
  const nav = document.getElementById('pagination');

  if (totalPages <= 1) {
    nav.innerHTML = '';
    return;
  }

  nav.innerHTML = Array.from({ length: totalPages }, (_, i) => {
    const n = i + 1;
    return `<button class="page-btn${n === currentPage ? ' active' : ''}"
                    onclick="renderPage(${n})"
                    aria-label="${n}페이지"
                    aria-current="${n === currentPage ? 'page' : 'false'}">${n}</button>`;
  }).join('');
}

init();
