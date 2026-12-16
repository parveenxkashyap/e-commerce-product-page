// Change main product image based on thumbnail click
function changeImage(imageSrc) {
    const mainImg = document.getElementById('main-image');
    if (mainImg) {
        mainImg.src = imageSrc;
    }
}

function getSafeQuantity() {
    const quantityInput = document.getElementById('quantity');
    const parsed = parseInt(quantityInput ? quantityInput.value : '1', 10);
    return Number.isNaN(parsed) || parsed < 1 ? 1 : parsed;
}

// Increase quantity
function increaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        quantityInput.value = getSafeQuantity() + 1;
    }
}

// Decrease quantity
function decreaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        const current = getSafeQuantity();
        quantityInput.value = current > 1 ? current - 1 : 1;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    let bagCount = 0;
    const addToCartBtn = document.getElementById('addToCartBtn');
    const cartCountEl = document.getElementById('cartCount');
    const cartStatusEl = document.getElementById('cartStatus');
    const promoBtn = document.getElementById('promoBtn');

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const qty = getSafeQuantity();
            bagCount += qty;
            if (cartCountEl) cartCountEl.textContent = String(bagCount);
            if (cartStatusEl) {
                cartStatusEl.textContent = `Added ${qty} item(s) to your bag.`;
            }
        });
    }

    if (promoBtn) {
        promoBtn.addEventListener('click', () => {
            promoBtn.textContent = '10% Discount Unlocked ✓';
            promoBtn.disabled = true;
        });
    }
});
