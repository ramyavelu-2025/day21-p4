    const apiKey = "YOUR_NEWSAPI_KEY"; // 🔑 Replace with your own API key from https://newsapi.org/
    const categorySelect = document.getElementById("categorySelect");
    const fetchBtn = document.getElementById("fetchBtn");
    const newsContainer = document.getElementById("newsContainer");
    const loading = document.getElementById("loading");
    const errorMsg = document.getElementById("error");

    // Restore last selected category from sessionStorage
    window.addEventListener("load", () => {
      const savedCategory = sessionStorage.getItem("selectedCategory");
      if (savedCategory) {
        categorySelect.value = savedCategory;
      }
      fetchTopHeadlines(categorySelect.value);
    });

    // Fetch with Promises
    function fetchTopHeadlines(category) {
      loading.style.display = "block";
      errorMsg.style.display = "none";
      newsContainer.innerHTML = "";

      const url = `https://newsapi.org/v2/top-headlines?country=in&category=${category}&apiKey=${apiKey}`;

      fetch(url)
        .then(res => {
          if (!res.ok) throw new Error("API request failed!");
          return res.json();
        })
        .then(data => {
          loading.style.display = "none";
          if (data.articles.length === 0) {
            errorMsg.style.display = "block";
            errorMsg.textContent = "No news found for this category.";
            return;
          }
          displayNews(data.articles);
        })
        .catch(err => {
          loading.style.display = "none";
          errorMsg.style.display = "block";
          errorMsg.textContent = "⚠️ Error fetching news: " + err.message;
        });
    }

    // Async/Await for category-based news
    async function fetchCategoryNews() {
      const category = categorySelect.value;
      sessionStorage.setItem("selectedCategory", category);
      loading.style.display = "block";
      errorMsg.style.display = "none";
      newsContainer.innerHTML = "";

      try {
        const res = await fetch(`https://newsapi.org/v2/top-headlines?country=in&category=${category}&apiKey=${apiKey}`);
        if (!res.ok) throw new Error("Invalid API Key or network issue!");
        const data = await res.json();
        loading.style.display = "none";
        if (data.articles.length === 0) {
          errorMsg.style.display = "block";
          errorMsg.textContent = "No news found.";
          return;
        }
        displayNews(data.articles);
      } catch (err) {
        loading.style.display = "none";
        errorMsg.style.display = "block";
        errorMsg.textContent = "⚠️ " + err.message;
      }
    }

    // Display news cards
    function displayNews(articles) {
      newsContainer.innerHTML = articles
        .map(article => `
          <div class="card">
            <img src="${article.urlToImage || 'https://via.placeholder.com/300x180'}" alt="news">
            <div class="card-content">
              <h3>${article.title}</h3>
              <p>${article.description || "No description available."}</p>
              <a href="${article.url}" target="_blank">Read More →</a>
            </div>
          </div>
        `).join("");
    }

    // Event Listeners
    fetchBtn.addEventListener("click", fetchCategoryNews);