import { addToCart } from "./carrito.js";
import { getCart } from "./storage.js";

const PRODUCTS_URL = new URL("./data/productos.json", import.meta.url);
const currencyFormatter = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
});

export function formatPrice(price) {
    return currencyFormatter.format(price);
}

export async function loadProducts() {
    const response = await fetch(PRODUCTS_URL);
    if (!response.ok) {
        throw new Error(`No se pudieron cargar los productos (${response.status}).`);
    }

    const products = await response.json();
    if (!Array.isArray(products)) {
        throw new TypeError("El catálogo de productos no tiene el formato esperado.");
    }

    return products;
}

function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = new URL(product.image, import.meta.url).href;
    image.alt = `Portada de ${product.title}`;
    image.loading = "lazy";

    const details = document.createElement("div");
    details.className = "product-details";

    const title = document.createElement("h3");
    title.textContent = product.title;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const button = document.createElement("button");
    button.className = "button button-primary";
    button.type = "button";
    button.textContent = "Agregar al carrito";
    button.dataset.addToCart = product.id;

    button.addEventListener("click", () => {
        addToCart(product.id);
        window.location.href = new URL("./pages/carrito.html", import.meta.url).href;
    });

    details.append(title, description, price, button);
    card.append(image, details);
    return card;
}

export function renderProducts(products, container) {
    container.replaceChildren(...products.map(createProductCard));

    if (products.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "Pronto habrá nuevos libros para descubrir.";
        container.append(emptyMessage);
    }
}

function updateCartCount() {
    const count = getCartCount();
    document.querySelectorAll("[data-cart-count]").forEach((counter) => {
        counter.textContent = String(count);
        counter.setAttribute("aria-label", `${count} libros en el carrito`);
    });
}

function getCartCount() {
    return getCart().reduce((total, item) => total + item.quantity, 0);
}

export function initializeSite() {
    updateCartCount();
    window.addEventListener("cartchange", updateCartCount);

    const form = document.querySelector("[data-contact-form]");
    if (form) {
        initializeContactForm(form);
    }
}

function initializeContactForm(form) {
    form.addEventListener("submit", (event) => {
        const name = form.elements.namedItem("nombre");
        const email = form.elements.namedItem("email");
        const message = form.elements.namedItem("mensaje");
        const status = document.querySelector("[data-contact-status]");
        const fields = [name, email, message];
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const problems = [];
        fields.forEach((field) => field.removeAttribute("aria-invalid"));

        if (!name.value.trim() || name.value.trim().length < 2) {
            name.setAttribute("aria-invalid", "true");
            problems.push("Escribe tu nombre (al menos 2 caracteres).");
        }
        if (!emailPattern.test(email.value.trim())) {
            email.setAttribute("aria-invalid", "true");
            problems.push("Ingresa un correo electrónico válido.");
        }
        if (!message.value.trim() || message.value.trim().length < 10) {
            message.setAttribute("aria-invalid", "true");
            problems.push("El mensaje debe tener al menos 10 caracteres.");
        }

        if (problems.length > 0) {
            event.preventDefault();
            status.textContent = problems.join(" ");
            status.classList.add("is-error");
            fields.find((field) => field.getAttribute("aria-invalid") === "true").focus();
            return;
        }

        fields.forEach((field) => {
            field.value = field.value.trim();
        });
        status.textContent = "Enviando tu mensaje...";
        status.classList.remove("is-error");
    });
}
