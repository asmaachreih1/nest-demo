const API_BASE_URL = 'http://localhost:3000';

// 1. Fetch & Render Products
async function loadProducts() {
  const productList = document.getElementById('product-list');
  try {
    const response = await fetch(`${API_BASE_URL}/products`);
    if (!response.ok) throw new Error('API Error');
    const products = await response.json();

    if (products.length === 0) {
      productList.innerHTML = '<p>No products available yet.</p>';
      return;
    }

    productList.innerHTML = products.map(product => `
      <div class="card fade-in">
        <img src="${product.imageUrl}" alt="${product.name}" class="product-image" loading="lazy" />
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error('Failed to load products:', error);
    productList.innerHTML = '<p class="loading">Failed to load products. Is the server running?</p>';
  }
}

let cartItemsCount = 0;

function addToCart(productId) {
  cartItemsCount++;
  const cartCountEl = document.getElementById('cart-count');
  if (cartCountEl) {
    cartCountEl.textContent = cartItemsCount;
    
    // Add brief animation ping
    cartCountEl.style.transform = 'scale(1.3)';
    setTimeout(() => {
      cartCountEl.style.transform = 'scale(1)';
    }, 200);
  }
}

// 2. Handle Contact Form
const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    const originalText = btn.innerText;
    btn.innerText = 'Sending...';
    btn.disabled = true;

    const payload = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      message: document.getElementById('message').value
    };

    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (response.ok) {
        contactStatus.innerHTML = '<p style="color: green; margin-top: 15px;">Message sent properly!</p>';
        contactForm.reset();
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      console.error(error);
      contactStatus.innerHTML = '<p style="color: red; margin-top: 15px;">Failed to send message. Server offline?</p>';
    } finally {
      btn.innerText = originalText;
      btn.disabled = false;
      setTimeout(() => { contactStatus.innerHTML = ''; }, 5000);
    }
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
});
