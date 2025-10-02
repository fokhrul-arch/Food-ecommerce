// Products Data
const products = [
  {
    id: "beef-achar",
    name: "Traditional Beef Achar",
    description:
      "Slow-cooked beef in aromatic spices and tangy pickle sauce. A perfect accompaniment to rice and bread.",
    price: 600.00,
    image: "public/traditional-beef-achar-pickle-in-glass-jar.jpg",
  },
  {
    id: "chilli-oil",
    name: "Fiery Chilli Oil",
    description:
      "Premium chilli oil infused with Sichuan peppercorns and aromatic spices. Adds heat and depth to any dish.",
    price: 420.00,
    image: "public/red-chilli-oil-in-elegant-glass-bottle.jpg",
  },
  {
    id: "chilli-sauce",
    name: "Artisan Chilli Sauce",
    description:
      "Handcrafted chilli sauce with the perfect balance of heat, sweetness, and umami. Versatile and delicious.",
    price: 240.00,
    image: "public/artisan-chilli-sauce-in-premium-bottle.jpg",
  },
  {
    id: "garlic-achar",
    name: "Spicy Garlic Achar",
    description: "Bold garlic pickle with a spicy kick. Made with fresh garlic cloves and traditional spices.",
    price: 150.00,
    image: "public/garlic-pickle-achar-in-glass-jar.jpg",
  },
  {
    id: "chilli-crisp",
    name: "Premium Chilli Crisp",
    description: "Crunchy chilli crisp with fried garlic, shallots, and premium spices. Addictively delicious.",
    price: 200.00,
    image: "public/chilli-crisp-with-fried-garlic-in-jar.jpg",
  },
  {
    id: "mango-achar",
    name: "Tangy Mango Achar",
    description: "Sweet and tangy mango pickle with aromatic spices. A traditional favorite with a modern twist.",
    price: 220.00,
    image: "public/mango-pickle-achar-in-traditional-jar.jpg",
  },
]

// Cart Management
class Cart {
  constructor() {
    this.items = this.loadCart()
    this.updateUI()
  }

  loadCart() {
    const saved = localStorage.getItem("cart")
    return saved ? JSON.parse(saved) : []
  }

  saveCart() {
    localStorage.setItem("cart", JSON.stringify(this.items))
  }

  addItem(product) {
    const existingItem = this.items.find((item) => item.id === product.id)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      this.items.push({
        ...product,
        quantity: 1,
      })
    }

    this.saveCart()
    this.updateUI()
  }

  removeItem(productId) {
    this.items = this.items.filter((item) => item.id !== productId)
    this.saveCart()
    this.updateUI()
  }

  updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      this.removeItem(productId)
      return
    }

    const item = this.items.find((item) => item.id === productId)
    if (item) {
      item.quantity = quantity
      this.saveCart()
      this.updateUI()
    }
  }

  getTotalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0)
  }

  getTotalPrice() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  clearCart() {
    this.items = []
    this.saveCart()
    this.updateUI()
  }

  updateUI() {
    // Update cart badge
    const badge = document.getElementById("cartBadge")
    const totalItems = this.getTotalItems()
    badge.textContent = totalItems
    badge.style.display = totalItems > 0 ? "flex" : "none"

    // Update cart drawer
    this.updateCartDrawer()
  }

  updateCartDrawer() {
    const cartItemCount = document.getElementById("cartItemCount")
    const cartEmpty = document.getElementById("cartEmpty")
    const cartItems = document.getElementById("cartItems")
    const cartFooter = document.getElementById("cartFooter")
    const totalPrice = document.getElementById("totalPrice")

    const totalItems = this.getTotalItems()
    cartItemCount.textContent = totalItems

    if (this.items.length === 0) {
      cartEmpty.style.display = "flex"
      cartItems.style.display = "none"
      cartFooter.style.display = "none"
    } else {
      cartEmpty.style.display = "none"
      cartItems.style.display = "flex"
      cartFooter.style.display = "block"

      // Render cart items
      cartItems.innerHTML = this.items
        .map(
          (item) => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4 class="cart-item-name">${item.name}</h4>
                        <p class="cart-item-price">Tk ${item.price.toFixed(2)}</p>
                        <div class="cart-item-controls">
                            <button class="quantity-button" onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                </svg>
                            </button>
                            <span class="cart-item-quantity">${item.quantity}</span>
                            <button class="quantity-button" onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="12" y1="5" x2="12" y2="19"></line>
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                </svg>
                            </button>
                            <button class="remove-button" onclick="cart.removeItem('${item.id}')">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polyline points="3 6 5 6 21 6"></polyline>
                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            `,
        )
        .join("")

      totalPrice.textContent = `TK ${this.getTotalPrice().toFixed(2)}`
    }
  }
}

// Initialize cart
const cart = new Cart()

// Render Products
function renderProducts() {
  const productsGrid = document.getElementById("productsGrid")

  productsGrid.innerHTML = products
    .map(
      (product) => `
        <div class="product-card">
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-image">
            </div>
            <div class="product-content">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">Tk ${product.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart('${product.id}', this)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    Add to Cart
                </button>
            </div>
        </div>
    `,
    )
    .join("")
}

// Add to Cart Handler
function addToCart(productId, button) {
  const product = products.find((p) => p.id === productId)
  if (product) {
    cart.addItem(product)

    // Visual feedback
    button.textContent = "Added!"
    button.disabled = true

    setTimeout(() => {
      button.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                Add to Cart
            `
      button.disabled = false
    }, 1000)
  }
}

// Cart Drawer Controls
const cartButton = document.getElementById("cartButton")
const cartDrawer = document.getElementById("cartDrawer")
const cartClose = document.getElementById("cartClose")
const cartOverlay = document.getElementById("cartOverlay")

function openCart() {
  cartDrawer.classList.add("open")
  document.body.style.overflow = "hidden"
}

function closeCart() {
  cartDrawer.classList.remove("open")
  document.body.style.overflow = ""
}

cartButton.addEventListener("click", openCart)
cartClose.addEventListener("click", closeCart)
cartOverlay.addEventListener("click", closeCart)

// Video Player
const video = document.getElementById("productVideo")
const playButton = document.getElementById("playButton")

playButton.addEventListener("click", async () => {
  try {
    await video.play()
    playButton.classList.add("hidden")
  } catch (error) {
    console.log("Video play interrupted:", error)
  }
})

video.addEventListener("play", () => {
  playButton.classList.add("hidden")
})

video.addEventListener("pause", () => {
  playButton.classList.remove("hidden")
})

video.addEventListener("ended", () => {
  playButton.classList.remove("hidden")
})

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Set Current Year in Footer
document.getElementById("currentYear").textContent = new Date().getFullYear()

// Media Configuration
const mediaConfig = {
  // Hero Video - Replace public/hero-video.mp4 with your own video file
  videoUrl: "public/hero-video.mp4",

  // Video Poster Image - Replace public/spices-pattern.jpg with your own poster image
  videoPoster: "public/spices-pattern.jpg",
}

function initializeVideo() {
  const video = document.getElementById("productVideo")
  if (video) {
    video.src = mediaConfig.videoUrl
    video.poster = mediaConfig.videoPoster
  }
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderProducts()
  cart.updateUI()
  initializeVideo()
})
