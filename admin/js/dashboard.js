document.addEventListener('DOMContentLoaded', () => {
  // State Management
  let articles = JSON.parse(localStorage.getItem('blog_articles')) || [];

  // UI Elements
  const navItems = document.querySelectorAll('.nav-item');
  const views = document.querySelectorAll('.view');
  const articleForm = document.getElementById('articleForm');
  const recentArticlesTable = document.getElementById('recentArticlesTable');
  const articlesGrid = document.getElementById('articlesGrid');
  const totalArticlesEl = document.getElementById('totalArticles');
  const addNewBtn = document.getElementById('addNewBtn');
  const cancelBtn = document.getElementById('cancelBtn');
  const notification = document.getElementById('notification');
  const searchInput = document.querySelector('.search-bar input');

  // View Routing
  function switchView(viewId) {
    views.forEach(view => view.classList.remove('active'));
    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) targetView.classList.add('active');

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.dataset.view === viewId) item.classList.add('active');
    });

    if (viewId === 'overview') loadRecentArticles();
    if (viewId === 'all-articles') loadAllArticles();
  }

  // Search Logic
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = articles.filter(article => article.title.toLowerCase().includes(query));

    // Refresh current view with filtered data
    const activeNav = document.querySelector('.nav-item.active');
    const currentView = activeNav ? activeNav.dataset.view : 'overview';

    if (currentView === 'overview') loadRecentArticles(filtered);
    if (currentView === 'all-articles') loadAllArticles(filtered);
  });

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const view = item.dataset.view;
      if (view) {
        e.preventDefault();
        switchView(view);
      }
    });
  });

  // Handle Image Upload
  const imageFile = document.getElementById('imageFile');
  const fileNameSpan = document.getElementById('fileName');
  const imageUrlInput = document.getElementById('image');
  let base64Image = '';

  imageFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      fileNameSpan.textContent = file.name;
      const reader = new FileReader();
      reader.onload = (event) => {
        base64Image = event.target.result;
        imageUrlInput.value = 'Local file selected';
        imageUrlInput.disabled = true;
      };
      reader.readAsDataURL(file);
    }
  });

  addNewBtn.addEventListener('click', () => {
    resetForm();
    switchView('article-form');
  });

  document.getElementById('viewAllBtn').addEventListener('click', () => {
    switchView('all-articles');
  });

  cancelBtn.addEventListener('click', () => switchView('overview'));

  // CRUD Operations
  articleForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const editIndex = parseInt(document.getElementById('editIndex').value);
    const article = {
      title: document.getElementById('title').value,
      category: document.getElementById('category').value,
      externalUrl: document.getElementById('externalUrl').value,
      image: base64Image || imageUrlInput.value || 'https://via.placeholder.com/800x400?text=No+Image',
      excerpt: document.getElementById('excerpt').value,
      content: document.getElementById('content').value,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      id: editIndex >= 0 ? articles[editIndex].id : Date.now()
    };

    if (editIndex >= 0) {
      articles[editIndex] = article;
      showNotification('Article updated successfully!');
    } else {
      articles.unshift(article);
      showNotification('Article created successfully!');
    }

    localStorage.setItem('blog_articles', JSON.stringify(articles));
    resetForm();
    switchView('overview');
    updateStats();
  });

  window.deleteArticle = (id) => {
    if (confirm('Are you sure you want to delete this article?')) {
      articles = articles.filter(a => a.id !== id);
      localStorage.setItem('blog_articles', JSON.stringify(articles));
      loadRecentArticles();
      loadAllArticles();
      updateStats();
      showNotification('Article deleted', 'error');
    }
  };

  window.editArticle = (id) => {
    const index = articles.findIndex(a => a.id === id);
    if (index >= 0) {
      const article = articles[index];
      document.getElementById('editIndex').value = index;
      document.getElementById('title').value = article.title;
      document.getElementById('category').value = article.category;
      document.getElementById('externalUrl').value = article.externalUrl || '';
      document.getElementById('image').value = article.image;
      document.getElementById('excerpt').value = article.excerpt;
      document.getElementById('content').value = article.content;

      document.getElementById('formTitle').innerText = 'Edit Article';
      switchView('view-article-form'); // Reuse view logic

      // Temporary fix for the ID naming mismatch in switchView
      views.forEach(view => view.classList.remove('active'));
      document.getElementById('view-article-form').classList.add('active');
    }
  };

  // UI Loading
  function loadRecentArticles(filteredList = null) {
    recentArticlesTable.innerHTML = '';
    const listToDisplay = filteredList || articles;
    listToDisplay.slice(0, 5).forEach(article => {
      const row = `
                <tr>
                    <td>${article.title}</td>
                    <td><span class="status-badge published">Published</span></td>
                    <td>${article.date}</td>
                    <td>
                        <div class="actions">
                            <button class="btn-action btn-edit" onclick="editArticle(${article.id})"><i class="fas fa-edit"></i></button>
                            <button class="btn-action btn-delete" onclick="deleteArticle(${article.id})"><i class="fas fa-trash"></i></button>
                        </div>
                    </td>
                </tr>
            `;
      recentArticlesTable.innerHTML += row;
    });
  }

  function loadAllArticles(filteredList = null) {
    articlesGrid.innerHTML = '';
    const listToDisplay = filteredList || articles;
    listToDisplay.forEach(article => {
      const card = `
                <div class="post-card">
                    <img src="${article.image}" alt="${article.title}">
                    <div class="post-card-content">
                        <h3>${article.title}</h3>
                        <p>${article.excerpt.substring(0, 100)}...</p>
                        <div class="actions">
                            <button class="btn-primary" onclick="editArticle(${article.id})">Edit</button>
                            <button class="btn-secondary" onclick="deleteArticle(${article.id})">Delete</button>
                        </div>
                    </div>
                </div>
            `;
      articlesGrid.innerHTML += card;
    });
  }

  function updateStats() {
    totalArticlesEl.innerText = articles.length;
  }

  function resetForm() {
    articleForm.reset();
    document.getElementById('editIndex').value = '-1';
    document.getElementById('formTitle').innerText = 'Create New Article';
    base64Image = '';
    fileNameSpan.textContent = '';
    imageUrlInput.disabled = false;
    imageUrlInput.value = '';
  }

  function showNotification(message, type = 'success') {
    notification.innerText = message;
    notification.style.background = type === 'success' ? 'var(--success)' : 'var(--danger)';
    notification.classList.add('show');
    setTimeout(() => notification.classList.remove('show'), 3000);
  }

  // Initial Load
  loadRecentArticles();
  updateStats();
});
