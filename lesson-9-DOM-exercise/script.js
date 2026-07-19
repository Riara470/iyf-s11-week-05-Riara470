// 1. SELECTION - Select elements
const title = document.querySelector("#main-title");
const paragraphs = document.querySelectorAll(".text");
const list = document.getElementById("list");

// 2. CONTENT MANIPULATION
document.querySelector("#btn1").addEventListener("click", () => {
  title.textContent = "Title Changed with JS!";
});

// 3. STYLE/ATTRIBUTE MANIPULATION  
document.querySelector("#btn2").addEventListener("click", () => {
  paragraphs.forEach(p => {
    p.classList.toggle("highlight");
  });
});

// 4. TRAVERSAL + CREATE ELEMENTS
document.querySelector("#btn3").addEventListener("click", () => {
  const newItem = document.createElement("li");
  newItem.textContent = "New Item";
  list.appendChild(newItem); // add to end
  // list.firstElementChild.style.color = "red"; // example of traversal
});