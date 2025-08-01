const posts = [
  {
    title: "Welcome to My Blog",
    date: "July 29, 2025",
    content: "This is my first blog post. Stay tuned for more content!"
  },
  {
    title: "Learning Web Development",
    date: "Juy 30, 2025",
    content: "Today I learned how to make a blog website using HTML, CSS, and JS!"
  }
];

const container = document.getElementById("blog-container");

posts.forEach(post => {
  const postDiv = document.createElement("div");
  postDiv.className = "post";
  postDiv.innerHTML = `
    <h2>${post.title}</h2>
    <p><em>${post.date}</em></p>
    <p>${post.content}</p>
  `;
  container.appendChild(postDiv);
});
