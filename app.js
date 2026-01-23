// Menu Data - Exact copy from PDF
// Helper function to get correct image path for GitHub Pages
const getImagePath = (filename) => {
    // Use a function that runs when called, not when the script loads
    const path = window.location.pathname;
    const hostname = window.location.hostname;
    
    // If on GitHub Pages (github.io domain)
    if (hostname.includes('github.io')) {
        // Extract repo name from pathname (e.g., /foodies-valentine-menu/ or /foodies-valentine-menu)
        const pathParts = path.split('/').filter(p => p);
        if (pathParts.length > 0) {
            const repoName = pathParts[0];
            return `/${repoName}/images/${filename}`;
        }
        // Fallback: if path is just /, use the known repo name
        return `/foodies-valentine-menu/images/${filename}`;
    }
    
    // For local development
    return `./images/${filename}`;
};

const MENU_ITEMS = [
    {
        name: "CHERRY ON TOP",
        icon: "🍒",
        lines: ["Vanilla Bourbon, Cherry Simple, Fresh Sour,", "Egg White Foam"],
        imageFile: "cherry-on-top.jpg"
    },
    {
        name: "SMOKEY EYES",
        icon: "💨",
        lines: ["Blanco Tequila, Mezcal, Fresh Grapefruit Juice,", "Rosemary Simple, Fresh Lime"],
        imageFile: "smokey-eyes.jpg"
    },
    {
        name: "ANGGY'S",
        subtitle: "STRAWBERRY MILKSHAKE",
        icon: "🍓",
        lines: ["Strawberry Purée, Strawberry Baileys,", "Vodka, Orgeat, Cream Drizzle"],
        imageFile: "anggys-strawberry-milkshake.jpg"
    },
    {
        name: "MOCKTAIL — BEATING HEART",
        icon: "♥",
        lines: ["Pomegranate Juice, Fresh Lemon, Rosemary Simple,", "NA Sparkling Wine"],
        imageFile: "mocktail-beating-heart.jpg"
    }
];

// State
let lastFocusedElement = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderDrinks();
    setupKeyboardNavigation();
});

// Render Drinks
function renderDrinks() {
    const drinksList = document.getElementById('drinksList');
    
    drinksList.innerHTML = '';
    
    MENU_ITEMS.forEach((drink, index) => {
        const drinkItem = createDrinkElement(drink, index);
        drinksList.appendChild(drinkItem);
    });
}

function createDrinkElement(drink, index) {
    const item = document.createElement('div');
    item.className = 'drink-item';
    item.setAttribute('role', 'listitem');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', `View details for ${drink.name}`);
    item.dataset.drinkIndex = index;
    
    // Handle click
    item.addEventListener('click', () => openModal(drink, item));
    
    // Handle keyboard
    item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal(drink, item);
        }
    });
    
    // Drink icon
    const icon = document.createElement('div');
    icon.className = 'drink-icon';
    icon.textContent = drink.icon;
    item.appendChild(icon);
    
    // Drink name
    const name = document.createElement('div');
    name.className = 'drink-name';
    name.textContent = drink.name;
    item.appendChild(name);
    
    // Subtitle (for ANGGY'S)
    if (drink.subtitle) {
        const subtitle = document.createElement('div');
        subtitle.className = 'drink-name';
        subtitle.style.fontSize = '1.1rem';
        subtitle.style.marginTop = '-0.5rem';
        subtitle.textContent = drink.subtitle;
        item.appendChild(subtitle);
    }
    
    // Ingredients
    const ingredients = document.createElement('div');
    ingredients.className = 'drink-ingredients';
    drink.lines.forEach(line => {
        const lineEl = document.createElement('span');
        lineEl.className = 'drink-ingredient-line';
        lineEl.textContent = line;
        ingredients.appendChild(lineEl);
    });
    item.appendChild(ingredients);
    
    return item;
}

// Modal Functions
function openModal(drink, triggerElement) {
    lastFocusedElement = triggerElement;
    
    const modal = document.getElementById('drinkModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalIngredients = document.getElementById('modalIngredients');
    
    // Set content
    modalTitle.textContent = drink.name;
    if (drink.subtitle) {
        modalTitle.textContent += ` ${drink.subtitle}`;
    }
    
    // Set image - calculate path fresh when modal opens
    const imageContainer = modalImage.parentElement;
    imageContainer.classList.remove('no-image');
    
    // Get the image path dynamically (recalculate each time)
    const imagePath = getImagePath(drink.imageFile);
    
    // Build full URL
    let imageUrl = imagePath;
    if (imagePath.startsWith('/')) {
        // For absolute paths (GitHub Pages), use full URL
        imageUrl = window.location.origin + imagePath;
    } else if (!imagePath.startsWith('http')) {
        // For relative paths, make them relative to current location
        const baseUrl = window.location.href.substring(0, window.location.href.lastIndexOf('/') + 1);
        imageUrl = baseUrl + imagePath.replace('./', '');
    }
    
    // Log for debugging
    console.log('Loading image:', {
        filename: drink.imageFile,
        path: imagePath,
        fullUrl: imageUrl,
        origin: window.location.origin,
        pathname: window.location.pathname
    });
    
    modalImage.src = imageUrl;
    modalImage.alt = drink.name;
    modalImage.style.display = 'block';
    
    // Handle missing image
    modalImage.onerror = function() {
        console.error('Image failed to load:', imageUrl);
        // Try with cache-busting
        const retryUrl = imageUrl + (imageUrl.includes('?') ? '&' : '?') + '_cb=' + Date.now();
        console.warn('Retrying with cache-busting:', retryUrl);
        this.src = retryUrl;
        
        // If that also fails, try placeholder
        this.onerror = function() {
            console.warn('Retry failed, trying placeholder...');
            const placeholderPath = getImagePath("placeholder.svg");
            const placeholderUrl = placeholderPath.startsWith('/')
                ? window.location.origin + placeholderPath
                : placeholderPath;
            this.src = placeholderUrl;
            this.onerror = function() {
                // If placeholder also fails, show emoji fallback
                console.warn('Placeholder also failed, showing emoji fallback');
                this.style.display = 'none';
                imageContainer.classList.add('no-image');
            };
        };
    };
    
    // Check if image loads successfully
    modalImage.onload = function() {
        imageContainer.classList.remove('no-image');
    };
    
    // Set ingredients
    modalIngredients.innerHTML = '';
    drink.lines.forEach(line => {
        const lineEl = document.createElement('span');
        lineEl.className = 'modal-ingredient-line';
        lineEl.textContent = line;
        modalIngredients.appendChild(lineEl);
    });
    
    // Show modal
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Focus trap
    trapFocus(modal);
    
    // Focus close button
    const closeBtn = modal.querySelector('.modal-close');
    setTimeout(() => closeBtn.focus(), 100);
}

function closeModal() {
    const modal = document.getElementById('drinkModal');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    
    // Return focus
    if (lastFocusedElement) {
        lastFocusedElement.focus();
        lastFocusedElement = null;
    }
}

// Focus Trap
function trapFocus(modal) {
    const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    function handleTab(e) {
        if (e.key !== 'Tab') return;
        
        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            }
        } else {
            if (document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    }
    
    modal.addEventListener('keydown', handleTab);
    
    // Clean up on close
    const observer = new MutationObserver(() => {
        if (modal.getAttribute('aria-hidden') === 'true') {
            modal.removeEventListener('keydown', handleTab);
            observer.disconnect();
        }
    });
    observer.observe(modal, { attributes: true, attributeFilter: ['aria-hidden'] });
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
    const modal = document.getElementById('drinkModal');
    if (e.target.classList.contains('modal-overlay')) {
        closeModal();
    }
});

// Close modal on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('drinkModal');
        if (modal.getAttribute('aria-hidden') === 'false') {
            closeModal();
        }
    }
});

// Keyboard Navigation Setup
function setupKeyboardNavigation() {
    // Arrow key navigation between drinks
    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('drinkModal');
        if (modal.getAttribute('aria-hidden') === 'false') return;
        
        const drinkItems = Array.from(document.querySelectorAll('.drink-item'));
        const currentIndex = drinkItems.findIndex(item => item === document.activeElement);
        
        if (currentIndex === -1) return;
        
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            const nextIndex = (currentIndex + 1) % drinkItems.length;
            drinkItems[nextIndex].focus();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const prevIndex = (currentIndex - 1 + drinkItems.length) % drinkItems.length;
            drinkItems[prevIndex].focus();
        }
    });
}
