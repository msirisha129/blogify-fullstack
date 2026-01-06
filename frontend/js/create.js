function createBlog() {
  const title = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();
  const author = document.getElementById("author").value.trim();
  const imageUrl = document.getElementById("imageUrl").value.trim();

  const userEmail = localStorage.getItem("userEmail");
  const token = localStorage.getItem("token");

  if (!userEmail || !token) {
    alert("Please login first");
    return;
  }

  if (!title || !content || !author) {
    alert("Please fill all fields");
    return;
  }

  fetch("https://blogify-fullstack-th80.onrender.com/api/blogs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({
      title,
      content,
      imageUrl,
      author: userEmail
    })
  })
  .then(res => res.json())
  .then(() => {
    alert("Blog published successfully 🎉");
    window.location.href = "index.html";
  })
  .catch(err => {
    console.error(err);
    alert("Error publishing blog");
  });
}
