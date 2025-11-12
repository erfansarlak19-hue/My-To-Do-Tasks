import "../src/style/style.css";
import { Header } from "./components/header/header";
import { loadItems, saveItems } from "./components/local/local.js";
import { Modal } from "./components/modal/modal";
import { initModal } from "./components/modal/modal.js";
import { renderTasks } from "./components/task/task.js";


let items = loadItems();
function syncRender() {
	saveItems(items);
}

const app = document.getElementById("app");
app.append(Header(), Modal());

const addBtn = document.getElementById("add-task-btn");
const { openModal, getFormValues, resetForm, closeModal } = initModal({
	onSave: () => {
		const { name, priority, state, deadline } = getFormValues();
		if (!name || !name.trim()) return;
		items.push({
			name: name,
			priority: priority || "",
			state,
			deadline,
		});
		syncRender();
		resetForm();
		renderTasks(items);
		closeModal();
	},
});


addBtn?.addEventListener("click", openModal);
