// Ingredient data
const ingredients = {
    fruits: [
        { name: 'Strawberry', icon: '🍓', color: '#FF6B6B', calories: 32, vitaminC: 98 },
        { name: 'Banana', icon: '🍌', color: '#FFE66D', calories: 89, vitaminC: 17 },
        { name: 'Blueberry', icon: '🫐', color: '#4ECDC4', calories: 57, vitaminC: 16 },
        { name: 'Mango', icon: '🥭', color: '#FFB347', calories: 60, vitaminC: 67 },
        { name: 'Pineapple', icon: '🍍', color: '#F4D03F', calories: 50, vitaminC: 79 },
        { name: 'Apple', icon: '🍏', color: '#95E1D3', calories: 52, vitaminC: 7 },
        { name: 'Orange', icon: '🍊', color: '#FF8C42', calories: 47, vitaminC: 88 },
        { name: 'Watermelon', icon: '🍉', color: '#FF6B9D', calories: 30, vitaminC: 13 }
    ],
    greens: [
        { name: 'Spinach', icon: '🥬', color: '#7CB342', calories: 23, vitaminC: 47 },
        { name: 'Kale', icon: '🥬', color: '#558B2F', calories: 33, vitaminC: 120 },
        { name: 'Cucumber', icon: '🥒', color: '#81C784', calories: 16, vitaminC: 4 },
        { name: 'Celery', icon: '🌿', color: '#AED581', calories: 14, vitaminC: 5 }
    ],
    boosters: [
        { name: 'Ginger', icon: '🫚', color: '#D4A574', calories: 5, vitaminC: 3 },
        { name: 'Protein', icon: '💪', color: '#9575CD', calories: 120, vitaminC: 0 },
        { name: 'Chia Seeds', icon: '🌰', color: '#8D6E63', calories: 58, vitaminC: 0 },
        { name: 'Honey', icon: '🍯', color: '#FFD54F', calories: 64, vitaminC: 1 }
    ]
};

let selectedIngredients = [];

// Initialize ingredient cards
function initializeIngredients() {
    Object.keys(ingredients).forEach(category => {
        const container = document.getElementById(category);
        ingredients[category].forEach(ingredient => {
            const card = createIngredientCard(ingredient);
            container.appendChild(card);
        });
    });
}

// Create ingredient card
function createIngredientCard(ingredient) {
    const card = document.createElement('div');
    card.className = 'ingredient-card';
    card.innerHTML = `
        <div class="ingredient-icon">${ingredient.icon}</div>
        <div class="ingredient-name">${ingredient.name}</div>
    `;
    
    card.addEventListener('click', () => toggleIngredient(ingredient, card));
    return card;
}

// Toggle ingredient selection
function toggleIngredient(ingredient, card) {
    const index = selectedIngredients.findIndex(i => i.name === ingredient.name);
    
    if (index > -1) {
        selectedIngredients.splice(index, 1);
        card.classList.remove('selected');
    } else {
        if (selectedIngredients.length < 6) {
            selectedIngredients.push(ingredient);
            card.classList.add('selected');
        } else {
            alert('Maximum 6 ingredients allowed!');
            return;
        }
    }
    
    updateBlendPreview();
}

// Update blend preview
function updateBlendPreview() {
    const container = document.getElementById('selectedIngredients');
    const juiceLiquid = document.getElementById('juiceLiquid');
    const caloriesEl = document.getElementById('calories');
    const vitaminCEl = document.getElementById('vitaminC');
    
    if (selectedIngredients.length === 0) {
        container.innerHTML = '<p class="empty-state">Select ingredients to start blending</p>';
        juiceLiquid.style.height = '0%';
        caloriesEl.textContent = '0';
        vitaminCEl.textContent = '0';
        return;
    }
    
    // Display selected ingredients
    container.innerHTML = selectedIngredients
        .map(ing => `<span class="ingredient-tag">${ing.icon} ${ing.name}</span>`)
        .join('');
    
    // Calculate nutrition
    const totalCalories = selectedIngredients.reduce((sum, ing) => sum + ing.calories, 0);
    const avgVitaminC = Math.round(
        selectedIngredients.reduce((sum, ing) => sum + ing.vitaminC, 0) / selectedIngredients.length
    );
    
    caloriesEl.textContent = totalCalories;
    vitaminCEl.textContent = avgVitaminC;
    
    // Update juice color (blend of selected colors)
    const blendedColor = blendColors(selectedIngredients.map(i => i.color));
    juiceLiquid.style.background = `linear-gradient(135deg, ${blendedColor} 0%, ${adjustColor(blendedColor, -20)} 100%)`;
    
    // Animate juice level
    const fillPercentage = Math.min(100, (selectedIngredients.length / 6) * 100);
    juiceLiquid.style.height = `${fillPercentage}%`;
}

// Blend colors
function blendColors(colors) {
    if (colors.length === 0) return '#FF6B6B';
    if (colors.length === 1) return colors[0];
    
    let r = 0, g = 0, b = 0;
    
    colors.forEach(color => {
        const rgb = hexToRgb(color);
        r += rgb.r;
        g += rgb.g;
        b += rgb.b;
    });
    
    r = Math.round(r / colors.length);
    g = Math.round(g / colors.length);
    b = Math.round(b / colors.length);
    
    return rgbToHex(r, g, b);
}

// Helper functions for color manipulation
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : { r: 255, g: 107, b: 107 };
}

function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function adjustColor(color, amount) {
    const rgb = hexToRgb(color);
    return rgbToHex(
        Math.max(0, Math.min(255, rgb.r + amount)),
        Math.max(0, Math.min(255, rgb.g + amount)),
        Math.max(0, Math.min(255, rgb.b + amount))
    );
}

// Blend animation
document.getElementById('blendButton').addEventListener('click', () => {
    if (selectedIngredients.length === 0) {
        alert('Please select at least one ingredient!');
        return;
    }
    
    const juiceLiquid = document.getElementById('juiceLiquid');
    const button = document.getElementById('blendButton');
    
    button.disabled = true;
    button.textContent = 'Blending... 🌀';
    juiceLiquid.classList.add('blending');
    
    setTimeout(() => {
        button.disabled = false;
        button.textContent = 'Blend It! 🌀';
        juiceLiquid.classList.remove('blending');
        
        // Show success message
        const ingredientNames = selectedIngredients.map(i => i.name).join(', ');
        alert(`🎉 Your delicious ${ingredientNames} blend is ready! Enjoy your healthy drink!`);
    }, 1000);
});

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeIngredients);