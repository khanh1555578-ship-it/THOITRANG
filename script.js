const products = [
	{ id: 1, name: "Áo Blazer Tweed Dáng Ngắn", category: "ao", price: 590000, icon: "🧥", bg: "linear-gradient(135deg, #fbcfe8, #f5d0fe)", sizes: ["S", "M", "L"] },
	{ id: 2, name: "Áo Sơ Mi Lụa Cổ Nơ", category: "ao", price: 380000, icon: "👚", bg: "linear-gradient(135deg, #ddd6fe, #bae6fd)", sizes: ["S", "M", "L", "XL"] },
	{ id: 3, name: "Áo Thun Cotton Form Rộng", category: "ao", price: 240000, icon: "👕", bg: "linear-gradient(135deg, #fde68a, #fecdd3)", sizes: ["M", "L", "XL"] },
	{ id: 4, name: "Quần Tây Ống Suông Cạp Cao", category: "quan", price: 450000, icon: "👖", bg: "linear-gradient(135deg, #c7d2fe, #e9d5ff)", sizes: ["S", "M", "L"] },
	{ id: 5, name: "Chân Váy Xếp Ly Dáng Dài", category: "quan", price: 420000, icon: "👗", bg: "linear-gradient(135deg, #fecdd3, #fed7aa)", sizes: ["S", "M", "L"] },
	{ id: 6, name: "Túi Xách Đeo Vai Mini", category: "phukien", price: 520000, icon: "👜", bg: "linear-gradient(135deg, #fed7aa, #fef08a)", sizes: ["Freesize"] },
	{ id: 7, name: "Kính Mát Gọng Vuông Retro", category: "phukien", price: 290000, icon: "🕶️", bg: "linear-gradient(135deg, #a7f3d0, #bae6fd)", sizes: ["Freesize"] },
	{ id: 8, name: "Giày Cao Gót Mũi Nhọn", category: "phukien", price: 640000, icon: "👠", bg: "linear-gradient(135deg, #f5d0fe, #fecdd3)", sizes: ["36", "37", "38", "39"] }
];

let selectedSizes = {};
let cart = [];
let currentCategory = "all";

function formatVND(num) {
	return num.toLocaleString("vi-VN") + "đ";
}

function renderProducts() {
	const grid = document.getElementById("product-grid");
	const filtered = currentCategory === "all" ? products : products.filter(p => p.category === currentCategory);

	grid.innerHTML = filtered.map(p => {
		if (!selectedSizes[p.id]) selectedSizes[p.id] = p.sizes[0];
		const catName = p.category === "ao" ? "Áo & Blazer" : p.category === "quan" ? "Quần & Váy" : "Phụ kiện";

		const sizeButtons = p.sizes.map(s => {
			const activeClass = selectedSizes[p.id] === s ? "selected" : "";
			return `<button class="size-opt ${activeClass}" onclick="selectSize(${p.id}, '${s}')">${s}</button>`;
		}).join("");

		return `
			<div class="card">
				<div class="card-img" style="background: ${p.bg};">${p.icon}</div>
				<div class="card-body">
					<div class="tag">${catName}</div>
					<div class="card-title">${p.name}</div>
					<div class="price">${formatVND(p.price)}</div>
					<div class="sizes">${sizeButtons}</div>
					<button class="add-btn" onclick="addToCart(${p.id})">+ Thêm vào túi</button>
				</div>
			</div>
		`;
	}).join("");
}

function selectSize(productId, size) {
	selectedSizes[productId] = size;
	renderProducts();
}

function addToCart(productId) {
	const product = products.find(p => p.id === productId);
	const size = selectedSizes[productId];
	const existing = cart.find(item => item.id === productId && item.size === size);

	if (existing) {
		existing.qty += 1;
	} else {
		cart.push({ id: product.id, name: product.name, price: product.price, size: size, qty: 1 });
	}
	updateCartUI();
}

function changeQty(index, delta) {
	cart[index].qty += delta;
	if (cart[index].qty <= 0) {
		cart.splice(index, 1);
	}
	updateCartUI();
}

function updateCartUI() {
	const count = cart.reduce((sum, item) => sum + item.qty, 0);
	const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

	document.getElementById("cart-count").innerText = count;
	document.getElementById("cart-total").innerText = formatVND(total);

	const container = document.getElementById("cart-items");
	if (cart.length === 0) {
		container.innerHTML = "<p style='text-align:center; color:#6b7280; margin-top:2rem;'>Túi mua sắm đang trống.</p>";
		return;
	}

	container.innerHTML = cart.map((item, idx) => `
		<div class="cart-item">
			<div class="item-info">
				<h4>${item.name}</h4>
				<small>Size: ${item.size} | ${formatVND(item.price)}</small>
			</div>
			<div class="qty-controls">
				<button class="qty-btn" onclick="changeQty(${idx}, -1)">-</button>
				<span>${item.qty}</span>
				<button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
			</div>
		</div>
	`).join("");
}

document.querySelectorAll(".filter-btn").forEach(btn => {
	btn.addEventListener("click", () => {
		document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
		btn.classList.add("active");
		currentCategory = btn.getAttribute("data-cat");
		renderProducts();
	});
});

document.getElementById("open-cart-btn").addEventListener("click", () => {
	document.getElementById("cart-modal").classList.add("open");
});

document.getElementById("close-cart-btn").addEventListener("click", () => {
	document.getElementById("cart-modal").classList.remove("open");
});

document.getElementById("checkout-btn").addEventListener("click", () => {
	if (cart.length === 0) {
		alert("Túi mua sắm của bạn đang trống!");
		return;
	}
	alert("Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại AURA STUDIO.");
	cart.length = 0;
	updateCartUI();
	document.getElementById("cart-modal").classList.remove("open");
});

renderProducts();
updateCartUI();
