import { saveItems } from "../local/local.js";
import { El } from "../utils/el.js";


export function renderTasks(items) {
	const table = document.getElementById("task-list");
	if (!table) return;
	while (table.rows.length > 1) table.deleteRow(1);
	items.forEach((item, idx) => {
		const tr = El({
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
						children: [icon(idx)],
					}),
				],
			});
		if (tr && tr.nodeType === 1) table.appendChild(tr);
	});

function icon(i) {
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
				eventListener: [
						{
							event: "click",
							callback: () => {
								items.splice(i, 1);
								saveItems(items);
								renderTasks(items);
							},
						},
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
};
}
