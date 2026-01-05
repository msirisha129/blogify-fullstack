const blogContainer = document.getElementById("blog");

const params = new URLSearchParams(window.location.search);
const blogId = params.get("id");

const userEmail = localStorage.getItem("userEmail");
let currentBlog = null;
const deleteModal = document.getElementById("deleteModal");

// Cancel delete
document.addEventListener("click", (e) => {
  if (e.target.id === "cancelDelete") {
    deleteModal.classList.remove("show");
    deleteModal.classList.add("hidden");
  }

  if (e.target.id === "confirmDelete") {
    deleteBlog();
  }
});


/* 🔥 FORCE HIDE MODALS ON PAGE LOAD 🔥 */
window.addEventListener("DOMContentLoaded", () => {
  const deleteModal = document.getElementById("deleteModal");
  const editModal = document.getElementById("editModal");

  if (deleteModal) {
    deleteModal.classList.remove("show");
    deleteModal.classList.add("hidden");
  }

  if (editModal) {
    editModal.classList.remove("show");
    editModal.classList.add("hidden");
  }
});

// LOAD BLOG
async function loadBlog() {
  try {
    const res = await fetch(`${API_URL}/${blogId}`);
    currentBlog = await res.json();
    const blog = currentBlog;

    const isOwner = userEmail === blog.author;

    blogContainer.innerHTML = `
      <div class="blog-card full">
        <h1>${blog.title}</h1>

        <p class="meta">
          By ${blog.author || "Unknown"} • 
          ${blog.createdAt ? new Date(blog.createdAt).toDateString() : "Today"}
        </p>

        <p>${blog.content || ""}</p>

        ${isOwner ? `
          <div class="blog-actions">
            <button class="edit-btn" onclick="openEditModal()">Edit</button>
            <button class="delete-btn" onclick="openDeleteModal()">Delete</button>
          </div>
        ` : ""}
      </div>
    `;
  } catch (err) {
    blogContainer.innerHTML = "<p>Blog not found</p>";
    console.error(err);
  }
}

// DELETE BLOG
async function deleteBlog() {
  const token = localStorage.getItem("token");

  await fetch(`${API_URL}/${blogId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  alert("Blog deleted successfully");
  window.location.href = "index.html";
}

// EDIT MODAL
function openEditModal() {
  if (!currentBlog) return;

  const modal = document.getElementById("editModal");
  modal.classList.remove("hidden");
  modal.classList.add("show");

  document.getElementById("editTitle").value = currentBlog.title;
  document.getElementById("editContent").value = currentBlog.content;
}

function closeEditModal() {
  const modal = document.getElementById("editModal");
  modal.classList.remove("show");
  modal.classList.add("hidden");
}

// DELETE MODAL (FIXED)
function openDeleteModal() {
  const modal = document.getElementById("deleteModal");
  modal.classList.remove("hidden");
}

function closeDeleteModal() {
  const modal = document.getElementById("deleteModal");
  modal.classList.add("hidden");
}


// SAVE EDIT
async function saveEdit() {
  const token = localStorage.getItem("token");

  await fetch(`${API_URL}/${blogId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      title: editTitle.value,
      content: editContent.value
    })
  });

  closeEditModal();
  loadBlog();
}

loadBlog();
