// script.js
const comments = [];

function commentSubmit() {
    const name = document.getElementById("user-name").value.trim();
    const comment = document.getElementById("user-comment").value.trim();
    const fileInput = document.getElementById("user-file");
    const file = fileInput.files[0];

    if (!name || !comment) return;

    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const newComment = { name, comment, image: e.target.result };
            comments.push(newComment);
            renderComment(newComment);
        };
        reader.readAsDataURL(file);
    } else {
        const newComment = { name, comment, image: null };
        comments.push(newComment);
        renderComment(newComment);
    }

    document.getElementById("user-name").value = "";
    document.getElementById("user-comment").value = "";
    fileInput.value = "";
}

function renderComment(newComment) {
    const container = document.getElementById("comments-container");

    const div = document.createElement("div");
    div.className = "bg-white p-4 rounded-xl shadow flex items-start space-x-4";

    let imageHTML = "";
    if (newComment.image) {
        imageHTML = `<img src="${newComment.image}" class="w-16 h-16 object-cover rounded-full">`;
    } else {
        imageHTML = `<div class="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center text-gray-600">👤</div>`;
    }

    div.innerHTML = `
    ${imageHTML}
    <div class="flex flex-col">
      <p class="font-bold">${newComment.name}</p>
      <p class="text-gray-700">${newComment.comment}</p>
    </div>
  `;

    container.append(div);
}
