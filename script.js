import { initializeCartControls, renderCart } from "./funcionescarrito.js";
import { clearCart } from "./carrito.js";
import { initializeSite, loadProducts, renderProducts } from "./ui.js";
import { applySpaceTheme } from "./visual.js";

applySpaceTheme();
initializeSite();

const productGrid = document.querySelector("[data-product-grid]");
const cartItems = document.querySelector("[data-cart-items]");
const cartTotal = document.querySelector("[data-cart-total]");
const clearCartButton = document.querySelector("[data-clear-cart]");

if (clearCartButton) {
    clearCartButton.addEventListener("click", clearCart);
}

async function initializeStore() {
    if (!productGrid && !cartItems) {
        return;
    }

    try {
        const products = await loadProducts();

        if (productGrid) {
            renderProducts(products, productGrid);
        }

        if (cartItems && cartTotal) {
            const updateCart = () => renderCart(products, cartItems, cartTotal);
            initializeCartControls(cartItems, updateCart);
            window.addEventListener("cartchange", updateCart);
            updateCart();
        }
    } catch (error) {
        console.error("No se pudo inicializar la tienda:", error);
        const status = document.querySelector("[data-product-status]");
        if (status) {
            status.textContent = "No se pudo cargar el catálogo. Inténtalo de nuevo más tarde.";
            status.classList.add("is-error");
        }
        if (productGrid) {
            productGrid.replaceChildren();
        }
        if (cartItems) {
            cartItems.textContent = "No se pudo cargar el carrito. Recarga la página para volver a intentarlo.";
        }
    }
}

initializeStore();
