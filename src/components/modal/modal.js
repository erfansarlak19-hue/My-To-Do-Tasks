import { El } from "../utils/el";

export function Modal() {
	return El({
		element: "div",
		className:
			"hidden fixed inset-0 bg-black/50 flex justify-center items-center",
		id: "modal",
		children: [
			El({
				element: "div",
				className: "bg-white p-6 rounded-md w-80 flex flex-col gap-3",
				children: [
					El({
						element: "input",
						className: "border p-2 rounded-md",
						placeholder: "Task Name",
						id: "task-name",
					}),
					El({
						element: "option",
						innerText: "Priority :",
					}),
					El({
						element: "select",
						className: "border p-2 rounded-md",
						id: "task-priority",
						children: [
							El({
								element: "option",
								innerText: "Low",
							}),
							El({
								element: "option",
								innerText: "Medium",
							}),
							El({
								element: "option",
								innerText: "High",
							}),
						],
					}),
					El({
						element: "div",
						innerText: "Status :",
					}),
					El({
						element: "select",
						className: "border p-2 rounded-md",
						id: "task-state",
						children: [
							El({
								element: "option",
								innerText: "Todo",
							}),
							El({
								element: "option",
								innerText: "Doing",
							}),
							El({
								element: "option",
								innerText: "Done",
							}),
						],
					}),
					El({
						element: "input",
						className: "border p-2 rounded-md",
						type: "date",
						id: "task-deadline",
					}),
					El({
						element: "div",
						className: "flex justify-between",
						children: [
							El({
								element: "button",
								className:
									"bg-blue-500 p-2 rounded-md hover:bg-blue-800 text-white cursor-pointer w-20",
								innerText: "cancel",
								id: "cancel-modal",
								type: "reset",
							}),
							El({
								element: "button",
								className:
									"bg-blue-500 p-2 rounded-md hover:bg-blue-800 text-white cursor-pointer w-20",
								innerText: "save",
								type: "click",
								id: "save-task",
							}),
						],
					}),
				],
			}),
		],
	});
}

// components/modal.js
export function initModal({ onSave } = {}) {
	const modal = document.getElementById("modal");
	const cancelBtn = document.getElementById("cancel-modal");
	const saveBtn = document.getElementById("save-task");

	const nameInput = document.getElementById("task-name");
	const prioInput = document.getElementById("task-priority");
	const stateSelect = document.getElementById("task-state");
	const dateInput = document.getElementById("task-deadline");



	function openModal() {
		modal?.classList.remove("hidden");
		document.body.style.overflow = "hidden";
		nameInput?.focus();
	}

	function closeModal() {
		modal?.classList.add("hidden");
		document.body.style.overflow = "";
	}

	function getFormValues() {
		return {
			name: nameInput?.value || "",
			priority: prioInput?.value || "",
			state: stateSelect?.value || "",
			deadline: dateInput?.value || "",
		};
	}

	function resetForm() {
		if (nameInput) nameInput.value = "";
		if (prioInput) prioInput.value = "";
		if (stateSelect) stateSelect.value = "";
		if (dateInput) dateInput.value = "";
	}

	cancelBtn?.addEventListener("click", closeModal);
	// بستن با کلیک روی بک‌درآپ
	modal?.addEventListener("click", (e) => {
		if (e.target === modal) closeModal();
	});
	saveBtn?.addEventListener("click", () => onSave?.());

	return { openModal, closeModal, getFormValues, resetForm };
}
