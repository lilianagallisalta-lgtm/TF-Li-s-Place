import { changeQuantity, removeFromCart } from "./carrito.js";
import { getCart } from "./storage.js";
import { formatPrice } from "./ui.js";

export function renderCart(products, container, totalElement) {
    const cart = getCart();
    const productById = new Map(products.map((product) => [product.id, product]));
    const fragment = document.createDocumentFragment();
    let total = 0;

    if (cart.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "Tu carrito está vacío. Explora el catálogo para encontrar tu próxima lectura.";
        fragment.append(emptyMessage);
    }

    cart.forEach((item) => {
        const product = productById.get(item.id);
        const row = document.createElement("article");
        row.className = "cart-item";

        if (!product) {
            const unavailable = document.createElement("p");
            unavailable.textContent = "Este libro ya no está disponible en el catálogo.";
            row.append(unavailable);
            row.append(createActionButton("Eliminar", "remove", item.id, "Eliminar libro no disponible"));
            fragment.append(row);
            return;
        }

        const image = document.createElement("img");
        image.src = new URL(product.image, import.meta.url).href;
        image.alt = `Portada de ${product.title}`;
        image.loading = "lazy";

        const details = document.createElement("div");
        details.className = "cart-item-details";

        const title = document.createElement("h2");
        title.textContent = product.title;

        const unitPrice = document.createElement("p");
        unitPrice.textContent = `Precio unitario: ${formatPrice(product.price)}`;

        const subtotal = product.price * item.quantity;
        const subtotalText = document.createElement("p");
        subtotalText.className = "cart-subtotal";
        subtotalText.textContent = `Subtotal: ${formatPrice(subtotal)}`;
        total += subtotal;

        const quantity = document.createElement("div");
        quantity.className = "quantity-controls";
        quantity.setAttribute("aria-label", `Cantidad de ${product.title}`);
        quantity.append(
            createActionButton("−", "decrease", item.id, `Restar una unidad de ${product.title}`),
            createQuantityLabel(item.quantity),
            createActionButton("+", "increase", item.id, `Sumar una unidad de ${product.title}`),
            createActionButton("Eliminar", "remove", item.id, `Eliminar ${product.title} del carrito`)
        );

        details.append(title, unitPrice, subtotalText, quantity);
        row.append(image, details);
        fragment.append(row);
    });

    container.replaceChildren(fragment);
    totalElement.textContent = formatPrice(total);
}

function createQuantityLabel(quantity) {
    const label = document.createElement("span");
    label.className = "quantity-value";
    label.textContent = String(quantity);
    return label;
}

function createActionButton(text, action, productId, accessibleName) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = action === "remove" ? "text-button" : "quantity-button";
    button.textContent = text;
    button.dataset.cartAction = action;
    button.dataset.productId = productId;
    button.setAttribute("aria-label", accessibleName);
    return button;
}

export function initializeCartControls(container, render) {
    container.addEventListener("click", (event) => {
        const button = event.target.closest("[data-cart-action]");
        if (!button || !container.contains(button)) {
            return;
        }

        const { cartAction, productId } = button.dataset;
        if (cartAction === "increase") {
            changeQuantity(productId, 1);
        } else if (cartAction === "decrease") {
            changeQuantity(productId, -1);
        } else if (cartAction === "remove") {
            removeFromCart(productId);
        }

        render();
    });
}
