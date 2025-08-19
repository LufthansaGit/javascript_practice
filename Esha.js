const blogList = document.getElementById("blogList");
let blogs = [];

// Load blogs from localStorage
const savedBlogs = localStorage.getItem("blogList");
if (savedBlogs) {
  blogs = JSON.parse(savedBlogs);
  showBlogs();
}

// If no blogs, fetch from API
if (blogs.length === 0) {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res) => res.json())
    .then((data) => {
      blogs = data;
      showBlogs();
    });
}

function showBlogs() {
  blogList.innerHTML = "";
  blogs.forEach((blog) => {
    const div = document.createElement("div");
    div.innerHTML = `<h3>${blog.title}</h3><p>${blog.body}</p><small>User ID: ${blog.userId}</small>`;
    blogList.appendChild(div);
  });
}

document.getElementById("openModal").onclick = () => {
  document.getElementById("createModal").style.display = "block";
};
document.getElementById("closeModal").onclick = () => {
  document.getElementById("createModal").style.display = "none";
};

document.getElementById("submitBlog").onclick = () => {
  const title = document.getElementById("title").value;
  const body = document.getElementById("body").value;
  const userId = document.getElementById("userId").value;

  if (title && body && userId) {
    // Send POST request
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify({ title, body, userId }),
      headers: { "Content-type": "application/json; charset=UTF-8" },
    })
      .then((res) => res.json())
      .then((newBlog) => {
        blogs.unshift(newBlog); // Add to top
        localStorage.setItem("blogList", JSON.stringify(blogs));
        showBlogs();
      });

    document.getElementById("createModal").style.display = "none";
  } else {
    alert("Fill all fields");
  }
};
