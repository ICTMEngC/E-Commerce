

function updateQuantity(itemId, change) {
    const quantityDisplay = document.getElementById(`quantity-${itemId}`);
    const totalDisplay = document.getElementById(`total-${itemId}`);
    const cartTotal = document.getElementById('cart-total');

    fetch(`/cart/update/${itemId}/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'X-CSRFToken': getCookie('csrftoken')
        },
        body: `action=${change > 0 ? 'increase' : 'decrease'}`
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                if (data.removed) {
                  
                    const itemElement = document.querySelector(`[data-item-id="${itemId}"]`);
                    if (itemElement) {
                        itemElement.remove();
                    }
                } else {
                    
                    quantityDisplay.textContent = data.new_quantity;

                    
                    totalDisplay.textContent = `$${data.new_total}`;
                }

                
                cartTotal.textContent = data.cart_total;

                
                const cartItems = document.querySelectorAll('.cart-item');
                if (cartItems.length === 0) {
                    location.reload();
                }
            }
        })
        .catch(error => console.error('Error:', error));
}

function removeItem(itemId) {
    if (confirm('Are you sure you want to remove this item from your cart?')) {
        fetch(`/cart/remove-item/${itemId}/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'X-CSRFToken': getCookie('csrftoken')
            }
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    
                    const itemElement = document.querySelector(`[data-item-id="${itemId}"]`);
                    if (itemElement) {
                        itemElement.remove();
                    }

                    
                    document.getElementById('cart-total').textContent = data.cart_total;

                    
                    const cartItems = document.querySelectorAll('.cart-item');
                    if (cartItems.length === 0) {
                        location.reload();
                    }
                }
            })
            .catch(error => console.error('Error:', error));
    }
}


function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}


document.addEventListener('DOMContentLoaded', function () {
    
    console.log('Cart JavaScript loaded successfully');
});
