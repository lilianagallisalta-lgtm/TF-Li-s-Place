const SPACE_THEME_ID = "lis-place-space-theme";

export function applySpaceTheme() {
    if (document.getElementById(SPACE_THEME_ID)) {
        return;
    }

    const backgroundUrl = new URL("./img/1 fondo.jpg", import.meta.url).href;
    const theme = document.createElement("style");
    theme.id = SPACE_THEME_ID;
    theme.textContent = `
        body {
            background-image:
                linear-gradient(180deg, rgb(12 9 29 / 24%), rgb(12 9 29 / 54%)),
                url("${backgroundUrl}");
            background-size: cover;
            background-position: center;
            background-attachment: fixed;
        }

        .hero {
            border-color: rgb(213 182 255 / 48%);
            background: linear-gradient(135deg, rgb(37 25 74 / 58%), rgb(19 15 43 / 58%));
            box-shadow: 0 24px 80px rgb(0 0 0 / 34%), 0 0 32px rgb(168 121 255 / 18%);
            backdrop-filter: blur(5px);
        }

        .product-card {
            overflow: visible;
            border-color: rgb(213 182 255 / 36%);
            background: rgb(12 9 29 / 76%);
            box-shadow: 0 12px 32px rgb(0 0 0 / 32%), 0 0 20px rgb(168 121 255 / 16%);
            transition: transform 180ms ease, box-shadow 180ms ease;
        }

        .product-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 18px 38px rgb(0 0 0 / 38%), 0 0 28px rgb(213 182 255 / 32%);
        }

        .product-card > img {
            border-radius: 12px 12px 0 0;
            box-shadow: 0 0 16px 4px rgb(255 255 255 / 52%);
        }

        .cart-item > img {
            box-shadow: 0 0 14px 3px rgb(255 255 255 / 42%);
        }

        .review-card,
        .contact-section,
        .cart-item {
            background: rgb(15 11 35 / 78%);
            backdrop-filter: blur(4px);
        }

        @media (max-width: 520px) {
            .product-card {
                overflow: visible;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .product-card {
                transition: none;
            }
        }
    `;

    document.head.append(theme);
}
