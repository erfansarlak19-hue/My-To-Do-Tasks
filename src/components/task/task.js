import { loadItems } from "../local/local.js";
import { initModal } from "../modal/modal.js";
import { El } from "../utils/el.js";

export function newTask() {
	const addBtn = document.getElementById("add-task-btn");
	const { openModal, closeModal, resetForm } = initModal({
		onSave() {
			resetForm();
			closeModal();
		},
	});
	if (addBtn) addBtn.addEventListener("click", openModal);
}

export function showTask() {
	const taskList = document.getElementById("task-list");
	const tasks = loadItems();
	console.log(tasks);
	tasks.forEach((item) => {
		taskList.append(
			El({
				element: "tr",
				className: "text-center",
				children: [
					El({
						element: "td",
						className: "border border-[#e2e2e2] text-start p-3",
						innerText: item.name,
					}),
					El({
						element: "td",
						className: "border border-[#e2e2e2] p-3 ",
						innerText: item.priority,
					}),
					El({
						element: "td",
						className: "border border-[#e2e2e2] p-3",
						innerText: item.state,
					}),
					El({
						element: "td",
						className: "border border-[#e2e2e2] p-3",
						innerText: item.deadline,
					}),
					El({
						element: "td",
						className: "border border-[#e2e2e2] p-3",
						children: [mood()],
					}),
				],
			})
		);
	});
	return;
}

function mood() {
	return El({
		element: "div",
		className: "flex gap-2 justify-center",
		children: [
			El({
				element: "button",
				className: "cursor-pointer",
				children: [
					El({
						element: "img",
						className: "w-[25px] h-[25px] rounded-md p-1 bg-[#dc3545]",
						src: "./public/delete-svgrepo-com.svg",
					}),
				],
			}),
			El({
				element: "button",
				className: "cursor-pointer",
				children: [
					El({
						element: "img",
						className: "w-[25px] h-[25px] p-1 bg-[#0d6efd] rounded-md",
						src: "./public/edit-svgrepo-com.svg",
					}),
				],
			}),
			El({
				element: "button",
				className: "cursor-pointer",
				children: [
					El({
						element: "img",
						className: "w-[25px] h-[25px] p-1 bg-[#6c757d] rounded-md",
						src: "./public/eye-svgrepo-com.svg",
					}),
				],
			}),
		],
	});
}
