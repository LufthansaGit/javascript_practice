const blogList = document.getElementById("blogList");
let blogs = [];

const savedBlogs = localStorage.getItem("blogList");
if (savedBlogs) {
  blogs = JSON.parse(savedBlogs);
  showBlogs();
}

//get function's codes
if (blogs.length === 0) {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res) => res.json())
    .then((data) => {
      blogs = data;
      showBlogs();
    });
}

//post function's codes
function showBlogs() {
  blogList.innerHTML = "";
  blogs.forEach((blog) => {
    const div = document.createElement("div");
    div.innerHTML = `
    <h2>${blog.id}</h2>
    <h3>${blog.title}</h3>
    <p>${blog.body}</p>
    <p>${blog.userId}</p>`;
    blogList.appendChild(div);
  });
}


const RedCar={
  color:"red",
  width:10
}

console.log(RedCar.color)
console.log(RedCar.w)

console.log("====================================");
console.log("PRINTING DOCUMENT");
console.log(document.innerHTML);
console.log("====================================");
let hello = (document.getElementById("title").onclick = () => {
  document.getElementById("createModal").style.display = "block";
});
document.getElementById("closeModal").onclick = () => {
  document.getElementById("createModal").style.display = "none";
};

document.getElementById("submitBlog").onclick = () => {
  const id = document.getElementById("id").value;
  const title = document.getElementById("title").value;
  const body = document.getElementById("body").value;
  const userId = document.getElementById("userId").value;

  if (id && title && body && userId) {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify({ id, title, body, userId }),
      headers: { "Content-type": "application/json; charset=UTF-8" },
    })
      .then((response) => response.json())
      .then((newBlog) => {
        blogs.push(newBlog);
        // localStorage.setItem("blogList", JSON.stringify(blogs));
        showBlogs();
      });

    document.getElementById("createModal").style.display = "none";
  } else {
    alert("Fill all fields");
  }
};
