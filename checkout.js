// Load cart from localStorage
function loadCart() {
  const saved = localStorage.getItem("cart")
  return saved ? JSON.parse(saved) : []
}

// Calculate totals
function calculateTotals(items) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return { totalItems, totalPrice }
}

// Render checkout page
function renderCheckout() {
  const items = loadCart()
  const checkoutContent = document.getElementById("checkoutContent")
  const cartBadge = document.getElementById("cartBadge")

  const { totalItems, totalPrice } = calculateTotals(items)

  // Update cart badge
  cartBadge.textContent = totalItems
  cartBadge.style.display = totalItems > 0 ? "flex" : "none"

  if (items.length === 0) {
    checkoutContent.innerHTML = `
            <div class="empty-cart">
                <h1>Your cart is empty</h1>
                <p>Add some products before checking out</p>
                <a href="index.html" class="button button-primary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M19 12H5M12 19l-7-7 7-7"></path>
                    </svg>
                    Continue Shopping
                </a>
            </div>
        `
    return
  }

  checkoutContent.innerHTML = `
        <h1 class="checkout-title">Checkout</h1>
        
        <div class="checkout-grid">
            <div class="checkout-card">
                <h2 class="card-title">Customer Information</h2>
                <form id="checkoutForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label" for="fullName">
                                Full Name <span class="required">*</span>
                            </label>
                            <input type="text" id="fullName" name="fullName" class="form-input" placeholder="Fahmida noor" required>
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="phone">
                                Phone Number <span class="required">*</span>
                            </label>
                            <input type="tel" id="phone" name="phone" class="form-input" placeholder="+88 0000000" required>
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="email">
                            Email Address <span class="required">*</span>
                        </label>
                        <input type="email" id="email" name="email" class="form-input" placeholder="noor@.com" required>
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="address">
                            Street Address <span class="required">*</span>
                        </label>
                        <input type="text" id="address" name="address" class="form-input" placeholder="Madani ave,DHAKA 1212" required>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label" for="city">
                                City <span class="required">*</span>
                            </label>
                            <input type="text" id="city" name="city" class="form-input" placeholder="Bangladesh" required>
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="postalCode">
                                Postal Code <span class="required">*</span>
                            </label>
                            <input type="text" id="postalCode" name="postalCode" class="form-input" placeholder="1212" required>
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="notes">
                            Order Notes (Optional)
                        </label>
                        <textarea id="notes" name="notes" class="form-textarea" placeholder="Any special instructions for your order..."></textarea>
                    </div>

                    <button type="submit" class="submit-button" id="submitButton">
                        Place Order - Tk ${totalPrice.toFixed(2)}
                    </button>
                </form>
            </div>

            <div class="checkout-card order-summary">
                <h2 class="card-title">Order Summary</h2>
                
                <div class="summary-items">
                    ${items
                      .map(
                        (item) => `
                        <div class="summary-item">
                            <img src="${item.image}" alt="${item.name}" class="summary-image">
                            <div class="summary-details">
                                <p class="summary-name">${item.name}</p>
                                <p class="summary-quantity">Qty: ${item.quantity}</p>
                                <p class="summary-price">Tk ${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        </div>
                    `,
                      )
                      .join("")}
                </div>

                <div class="summary-totals">
                    <div class="summary-row">
                        <span>Subtotal</span>
                        <span>Tk ${totalPrice.toFixed(2)}</span>
                    </div>
                    <div class="summary-row">
                        <span>Shipping</span>
                        <span>Calculated at next step</span>
                    </div>
                    <div class="summary-total">
                        <span>Total</span>
                        <span>Tk ${totalPrice.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    `

  // Add form submit handler
  const form = document.getElementById("checkoutForm")
  form.addEventListener("submit", handleSubmit)
}

// Handle form submission
async function handleSubmit(e) {
  e.preventDefault()

  const submitButton = document.getElementById("submitButton")
  submitButton.textContent = "Processing..."
  submitButton.disabled = true

  // Get form data
  const formData = new FormData(e.target)
  const data = Object.fromEntries(formData)

  // Simulate order processing
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // Here you would typically send the order to your backend
  console.log("Order submitted:", {
    customerInfo: data,
    items: loadCart(),
    total: calculateTotals(loadCart()).totalPrice,
  })

  // Clear cart
  localStorage.removeItem("cart")

  // Show success message
  alert("Order placed successfully! We'll contact you soon to confirm your order.")

  // Redirect to home page
  window.location.href = "index.html"
}

// Set current year
document.getElementById("currentYear").textContent = new Date().getFullYear()

// Initialize
document.addEventListener("DOMContentLoaded", renderCheckout)
