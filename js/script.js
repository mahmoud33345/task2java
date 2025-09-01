function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("الرجاء إدخال مهمة!");
    return;
  }

  const taskList = document.getElementById("taskList");

  const li = document.createElement("li");
  li.textContent = taskText;

  // عند الضغط على المهمة يتم شطبها
  li.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  // زر الحذف
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "حذف";
  deleteBtn.classList.add("delete");

  deleteBtn.addEventListener("click", function (e) {
    e.stopPropagation(); // منع تشغيل حدث النقر على li
    taskList.removeChild(li);
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = "";
}
