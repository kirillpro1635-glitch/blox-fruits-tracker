class BloxFruitsTracker {
    constructor() {
        this.fruits = [];
        this.autoRefreshInterval = null;
        this.isAutoRefresh = false;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadFruitsData();
        this.startAutoUpdateTime();
    }
    
    bindEvents() {
        document.getElementById('refreshBtn').addEventListener('click', () => {
            this.loadFruitsData();
        });
        
        document.getElementById('autoRefresh').addEventListener('click', () => {
            this.toggleAutoRefresh();
        });
        
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.filterFruits(e.target.value);
        });
        
        document.getElementById('rarityFilter').addEventListener('change', (e) => {
            this.filterFruitsByRarity(e.target.value);
        });
        
        document.getElementById('notifyBtn').addEventListener('click', () => {
            this.toggleNotifications();
        });
    }
    
    async loadFruitsData() {
        this.showLoading(true);
        
        try {
            // Здесь будет реальный API или парсинг
            // Пока используем mock данные
            this.fruits = await this.fetchFruitsData();
            this.renderFruits(this.fruits);
            this.updateLastUpdateTime();
        } catch (error) {
            console.error('Ошибка загрузки данных:', error);
            this.showError('Не удалось загрузить данные');
        } finally {
            this.showLoading(false);
        }
    }
    
    async fetchFruitsData() {
        // Имитация загрузки данных
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(this.generateMockData());
            }, 1000);
        });
    }
    
    generateMockData() {
        const fruits = [
            { id: 1, name: "Кило", icon: "🍌", rarity: "common", price: 50000, inStock: true },
            { id: 2, name: "Спин", icon: "🍎", rarity: "common", price: 75000, inStock: true },
            { id: 3, name: "Чоп", icon: "🍊", rarity: "uncommon", price: 150000, inStock: false },
            { id: 4, name: "Спринг", icon: "🌀", rarity: "uncommon", price: 200000, inStock: true },
            { id: 5, name: "Бомб", icon: "💣", rarity: "uncommon", price: 250000, inStock: true },
            { id: 6, name: "Смок", icon: "💨", rarity: "rare", price: 750000, inStock: false },
            { id: 7, name: "Флейм", icon: "🔥", rarity: "rare", price: 1000000, inStock: true },
            { id: 8, name: "Исэ", icon: "❄️", rarity: "rare", price: 1250000, inStock: true },
            { id: 9, name: "Дарк", icon: "🌑", rarity: "legendary", price: 2500000, inStock: false },
            { id: 10, name: "Лайт", icon: "⚡", rarity: "legendary", price: 3000000, inStock: true },
            { id: 11, name: "Магма", icon: "🌋", rarity: "legendary", price: 3500000, inStock: true },
            { id: 12, name: "Будда", icon: "🕌", rarity: "mythical", price: 5000000, inStock: false },
            { id: 13, name: "Леопард", icon: "🐆", rarity: "mythical", price: 7500000, inStock: true }
        ];
        
        // Рандомное обновление стока для демонстрации
        return fruits.map(fruit => ({
            ...fruit,
            inStock: Math.random() > 0.4 // 60% шанс что в стоке
        }));
    }
    
    renderFruits(fruits) {
        const container = document.getElementById('fruitsContainer');
        container.innerHTML = '';
        
        fruits.forEach(fruit => {
            const fruitCard = this.createFruitCard(fruit);
            container.appendChild(fruitCard);
        });
    }
    
    createFruitCard(fruit) {
        const card = document.createElement('div');
        card.className = `fruit-card ${fruit.inStock ? 'in-stock' : 'out-of-stock'}`;
        
        card.innerHTML = `
            <div class="fruit-header">
                <div class="fruit-icon">${fruit.icon}</div>
                <div>
                    <div class="fruit-name">${fruit.name}</div>
                    <span class="fruit-rarity rarity-${fruit.rarity}">${this.getRarityName(fruit.rarity)}</span>
                </div>
            </div>
            <div class="fruit-info">
                <div class="stock-status">${fruit.inStock ? '✅ В наличии' : '❌ Нет в наличии'}</div>
            </div>
            <div class="fruit-info">
                <span class="price">💵 ${this.formatPrice(fruit.price)}</span>
            </div>
            <div class="fruit-info">
                <small>🆔 ID: ${fruit.id}</small>
            </div>
        `;
        
        return card;
    }
    
    getRarityName(rarity) {
        const names = {
            common: 'Обычный',
            uncommon: 'Необычный',
            rare: 'Редкий',
            legendary: 'Легендарный',
            mythical: 'Мифический'
        };
        return names[rarity] || rarity;
    }
    
    formatPrice(price) {
        return price.toLocaleString('ru-RU') + ' $';
    }
    
    filterFruits(searchTerm) {
        const filtered = this.fruits.filter(fruit => 
            fruit.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        this.renderFruits(filtered);
    }
    
    filterFruitsByRarity(rarity) {
        if (rarity === 'all') {
            this.renderFruits(this.fruits);
        } else {
            const filtered = this.fruits.filter(fruit => fruit.rarity === rarity);
            this.renderFruits(filtered);
        }
    }
    
    toggleAutoRefresh() {
        const button = document.getElementById('autoRefresh');
        
        if (this.isAutoRefresh) {
            clearInterval(this.autoRefreshInterval);
            this.isAutoRefresh = false;
            button.classList.remove('active');
            button.textContent = '⏰ Авто-обновление (30 сек)';
        } else {
            this.autoRefreshInterval = setInterval(() => {
                this.loadFruitsData();
            }, 30000);
            this.isAutoRefresh = true;
            button.classList.add('active');
            button.textContent = '⏹️ Остановить авто-обновление';
        }
    }
    
    toggleNotifications() {
        const button = document.getElementById('notifyBtn');
        
        if ('Notification' in window) {
            if (Notification.permission === 'granted') {
                button.classList.toggle('active');
                this.showNotification('Уведомления ' + 
                    (button.classList.contains('active') ? 'включены' : 'выключены'));
            } else if (Notification.permission !== 'denied') {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        button.classList.add('active');
                    }
                });
            }
        }
    }
    
    showNotification(message) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Blox Fruits Tracker', {
                body: message,
                icon: '/images/icon.png'
            });
        }
    }
    
    updateLastUpdateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('ru-RU');
        document.getElementById('updateTime').textContent = timeString;
    }
    
    startAutoUpdateTime() {
        setInterval(() => {
            this.updateLastUpdateTime();
        }, 1000);
    }
    
    showLoading(show) {
        document.getElementById('loading').style.display = show ? 'block' : 'none';
    }
    
    showError(message) {
        const container = document.getElementById('fruitsContainer');
        container.innerHTML = `<div class="error">${message}</div>`;
    }
}

// Запуск приложения
document.addEventListener('DOMContentLoaded', () => {
    new BloxFruitsTracker();
});
