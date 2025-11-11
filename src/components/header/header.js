
import { El } from "../utils/el";

export function Header() {
	return El({
		element: "body",
		children: [
			El({
				element: "nav",
				className:
					"bg-[#6200ea] px-3 w-full items-center h-15 flex justify-between",
				children: [
					El({
						element: "div",
						className: "flex gap-2 flex-row-reverse",
						children: [
							El({
								element: "div",
								className: "text-white text-xl",
								innerText: "My To-Do Tasks",
							}),
							El({
								element: "img",
								src: "./public/list-ul-alt-svgrepo-com.svg",
								className: "w-[30px]",
							}),
						],
					}),
					El({
						element: "div",
						className: "flex gap-2 flex-row-reverse p-2",
						children: [
							El({
								element: "div",
								className: "flex gap-2 ",
								children: [
									El({
										element: "img",
										className: "w-[30px]",
										src: "./public/filter-fill-svgrepo-com.svg",
									}),
									El({
										element: "button",
										className: "cursor-pointer",
										id: "add-task-btn",
										children: [
											El({
												element: "img",
												className: "w-[30px]",
												src: "./public/plus-square-svgrepo-com.svg",
											}),
										],
									}),
								],
							}),
							El({
								element: "div",
								className:
									"flex flex-row-reverse px-2 h-8 gap-1 bg-[#7926ed] rounded-md",
								children: [
									El({
										element: "input",
										className: " px-2 text-[#b588f5] outline-none ",
										placeholder: "search",
									}),
									El({
										element: "img",
										src: "./public/search-svgrepo-com.svg",
										className: "w-[25px]",
									}),
								],
							}),
						],
					}),
				],
			}),
			El({
				element: "table",
				className: "w-full h-15",
				id: "task-list",
				children: [
					El({
						element: "tr",
						children: [
							El({
								element: "th",
								className: "border border-[#e2e2e2] text-start p-3",
								innerText: "Task Name",
							}),
							El({
								element: "th",
								className: "border border-[#e2e2e2]",
								innerText: "Priority",
							}),
							El({
								element: "th",
								className: "border border-[#e2e2e2]",
								innerText: "Status",
							}),
							El({
								element: "th",
								className: "border border-[#e2e2e2]",
								innerText: "Deadline",
							}),
							El({
								element: "th",
								className: "border border-[#e2e2e2]",
								innerText: "Action",
							}),
						],
					}),
				],
			}),
		],
	});
}




