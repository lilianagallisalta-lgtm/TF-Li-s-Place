import { getCart, saveCart } from "./storage.js";

function publishCartChange(cart) {
    window.dispatchEvent(new CustomEvent("cartchange", { detail: { cart } }));
}

export function addToCart(productId) {
    const cart = getCart();
    const existingItem = cart.find((item) => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }

    saveCart(cart);
    publishCartChange(cart);
}

export function changeQuantity(productId, amount) {
    const cart = getCart();
    const item = cart.find((entry) => entry.id === productId);

    if (!item) {
        return;
    }

    item.quantity += amount;
    const updatedCart = cart.filter((entry) => entry.quantity > 0);
    saveCart(updatedCart);
    publishCartChange(updatedCart);
}

export function removeFromCart(productId) {
    const updatedCart = getCart().filter((item) => item.id !== productId);
    saveCart(updatedCart);
    publishCartChange(updatedCart);
}

export function clearCart() {
    saveCart([]);
    publishCartChange([]);
}
