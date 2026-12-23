let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const storageKey = "tasks";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved) && saved.every(task => typeof task === "string")) {
      return saved;
    }
  } catch {
    // Нет доступа к хранилищу или запись повреждена.
  }
  return items;
}

function createItem(item) {
  const template = document.getElementById("to-do__item-template");
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");
  textElement.textContent = item;
  let originalText = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    syncTasks();
  });
  duplicateButton.addEventListener("click", () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    syncTasks();
  });
  editButton.addEventListener("click", () => {
    originalText = textElement.textContent;
    textElement.contentEditable = "true";
    textElement.focus();
  });
  textElement.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.isComposing) {
      event.preventDefault();
      textElement.blur();
    }
  });
  textElement.addEventListener("blur", () => {
    textElement.contentEditable = "false";
    textElement.textContent = textElement.textContent.trim() || originalText;
    syncTasks();
  });
  return clone;
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];
  itemsNamesElements.forEach(element => tasks.push(element.textContent));
  return tasks;
}

function saveTasks(tasks) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  } catch {
    console.warn("Не удалось сохранить список в этом браузере.");
  }
}

function syncTasks() {
  items = getTasksFromDOM();
  saveTasks(items);
}

items = loadTasks();
items.forEach(item => listElement.append(createItem(item)));

formElement.addEventListener("submit", event => {
  event.preventDefault();
  const item = inputElement.value.trim();
  if (!item) return;
  listElement.prepend(createItem(item));
  syncTasks();
  inputElement.value = "";
});
