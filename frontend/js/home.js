const blogsContainer = document.getElementById("blogs");

fetch("https://blogify-fullstack-th80.onrender.com/api/blogs")
  .then(res => res.json())
  .then(blogs => {

    // 🔥 API RETURNS ARRAY
    if (!blogs || blogs.length === 0) {
      blogsContainer.innerHTML = "<p>No blogs found</p>";
      return;
    }

    blogsContainer.innerHTML = "";

    blogs.forEach(blog => {
      blogsContainer.innerHTML += `
      <a href="view.html?id=${blog._id}" class="blog-link">
        <div class="blog-card">
          ${blog.imageUrl ? `<img src="${blog.imageUrl}" />` : ""}
          <h3>${blog.title}</h3>
          <p>${blog.content.substring(0, 120)}...</p>
          <small>By ${blog.author}</small>
        </div>
        </a>
      `;
    });
  })
  .catch(err => {
    console.error(err);
    blogsContainer.innerHTML = `
  <div class="empty-state">
    <h2>No blogs yet ✨</h2>
    <p>Start writing your first story</p>
    <a href="create.html">Write a blog</a>
  </div>
`;

  });
