const lsKey = "tasks";

export function loadItems() {
		const loc = localStorage.getItem(lsKey);
		return loc ? JSON.parse(loc) : [];
}

export function saveItems(items) {
	localStorage.setItem(lsKey, JSON.stringify(items || []));
}
