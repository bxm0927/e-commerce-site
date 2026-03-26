var FavoriteManager = {
    STORAGE_KEY: 'ecommerce_favorites',
    
    getFavorites: function() {
        var data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },
    
    saveFavorites: function(favorites) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(favorites));
    },
    
    isFavorite: function(productId) {
        var favorites = this.getFavorites();
        return favorites.some(function(item) {
            return item.id === productId;
        });
    },
    
    addFavorite: function(product) {
        var favorites = this.getFavorites();
        if (!this.isFavorite(product.id)) {
            favorites.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                addTime: new Date().getTime()
            });
            this.saveFavorites(favorites);
            return true;
        }
        return false;
    },
    
    removeFavorite: function(productId) {
        var favorites = this.getFavorites();
        var newFavorites = favorites.filter(function(item) {
            return item.id !== productId;
        });
        this.saveFavorites(newFavorites);
    },
    
    toggleFavorite: function(product) {
        if (this.isFavorite(product.id)) {
            this.removeFavorite(product.id);
            return false;
        } else {
            this.addFavorite(product);
            return true;
        }
    },
    
    getFavoriteCount: function() {
        return this.getFavorites().length;
    },
    
    clearAll: function() {
        localStorage.removeItem(this.STORAGE_KEY);
    }
};

var ProductData = {
    products: {
        'p001': { id: 'p001', name: 'HTC新渴望8系列', price: '1899', image: 'images/shopImg.jpg' },
        'p002': { id: 'p002', name: 'NFC蓝牙耳机', price: '149', image: 'images/shopImg.jpg' },
        'p003': { id: 'p003', name: 'Apple iPad mini 16G wifi版', price: '999', image: 'images/des_big.jpg' },
        'p004': { id: 'p004', name: '智能手表Pro', price: '299', image: 'images/shopImg.jpg' },
        'p005': { id: 'p005', name: '无线充电器', price: '89', image: 'images/shopImg.jpg' },
        'p006': { id: 'p006', name: '蓝牙音箱', price: '199', image: 'images/shopImg.jpg' },
        'p007': { id: 'p007', name: '移动电源10000mAh', price: '79', image: 'images/shopImg.jpg' },
        'p008': { id: 'p008', name: '手机支架', price: '29', image: 'images/shopImg.jpg' }
    },
    
    getProduct: function(id) {
        return this.products[id] || null;
    },
    
    getAllProducts: function() {
        return Object.values(this.products);
    }
};

function createFavoriteButton(productId, isSmall) {
    var isFav = FavoriteManager.isFavorite(productId);
    var btnClass = isSmall ? 'fav-btn fav-btn-sm' : 'fav-btn';
    var activeClass = isFav ? ' fav-active' : '';
    var text = isFav ? '已收藏' : '收藏';
    
    if (isSmall) {
        return '<button class="' + btnClass + activeClass + '" data-id="' + productId + '" onclick="handleFavoriteClick(\'' + productId + '\', this, event)">' +
               '<span class="fav-icon">♥</span></button>';
    }
    
    return '<button class="' + btnClass + activeClass + '" data-id="' + productId + '" onclick="handleFavoriteClick(\'' + productId + '\', this, event)">' +
           '<span class="fav-icon">♥</span><span class="fav-text">' + text + '</span></button>';
}

function handleFavoriteClick(productId, btnElement, event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    var product = ProductData.getProduct(productId);
    if (!product) {
        product = {
            id: productId,
            name: btnElement.closest('.shop_item, .shopItem_sm, .item')?.querySelector('h3, p a')?.textContent?.trim() || '商品',
            price: btnElement.closest('.shop_item, .shopItem_sm, .item')?.querySelector('.money, p')?.textContent?.replace(/[^\d.]/g, '') || '0',
            image: btnElement.closest('.shop_item, .shopItem_sm, .item')?.querySelector('img')?.src || 'images/shopImg.jpg'
        };
    }
    
    var isNowFavorite = FavoriteManager.toggleFavorite(product);
    
    if (isNowFavorite) {
        btnElement.classList.add('fav-active');
        btnElement.querySelector('.fav-text') && (btnElement.querySelector('.fav-text').textContent = '已收藏');
        showToast('收藏成功！');
    } else {
        btnElement.classList.remove('fav-active');
        btnElement.querySelector('.fav-text') && (btnElement.querySelector('.fav-text').textContent = '收藏');
        showToast('已取消收藏');
    }
    
    updateFavoriteCount();
}

function showToast(message) {
    var existingToast = document.querySelector('.fav-toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    var toast = document.createElement('div');
    toast.className = 'fav-toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(function() {
        toast.classList.add('show');
    }, 10);
    
    setTimeout(function() {
        toast.classList.remove('show');
        setTimeout(function() {
            toast.remove();
        }, 300);
    }, 2000);
}

function updateFavoriteCount() {
    var countElements = document.querySelectorAll('.fav-count');
    var count = FavoriteManager.getFavoriteCount();
    countElements.forEach(function(el) {
        el.textContent = count;
    });
}

function initFavoriteButtons() {
    var productCards = document.querySelectorAll('.shop_item');
    productCards.forEach(function(card, index) {
        var productId = 'p00' + (index + 1);
        if (!card.querySelector('.fav-btn')) {
            var favBtn = document.createElement('div');
            favBtn.innerHTML = createFavoriteButton(productId, false);
            card.appendChild(favBtn.firstElementChild);
        }
    });
    
    var smallCards = document.querySelectorAll('.shopItem_sm');
    smallCards.forEach(function(card, index) {
        var productId = 'p00' + (index + 5);
        if (!card.querySelector('.fav-btn')) {
            var favBtn = document.createElement('div');
            favBtn.innerHTML = createFavoriteButton(productId, true);
            card.style.position = 'relative';
            card.appendChild(favBtn.firstElementChild);
        }
    });
    
    updateFavoriteCount();
}

function renderFavoritePage() {
    var container = document.getElementById('favorite-list');
    if (!container) return;
    
    var favorites = FavoriteManager.getFavorites();
    
    if (favorites.length === 0) {
        container.innerHTML = '<div class="empty-favorites">' +
            '<div class="empty-icon">♡</div>' +
            '<p>暂无收藏商品</p>' +
            '<a href="index.html" class="go-shopping">去逛逛</a>' +
            '</div>';
        return;
    }
    
    var html = '<div class="favorite-grid">';
    favorites.forEach(function(item) {
        html += '<div class="favorite-item" data-id="' + item.id + '">' +
            '<div class="favorite-img">' +
            '<a href="商品介绍.html?id=' + item.id + '"><img src="' + item.image + '" alt="' + item.name + '"></a>' +
            '</div>' +
            '<div class="favorite-info">' +
            '<h3><a href="商品介绍.html?id=' + item.id + '">' + item.name + '</a></h3>' +
            '<p class="favorite-price">￥' + item.price + '</p>' +
            '<p class="favorite-time">收藏于 ' + formatTime(item.addTime) + '</p>' +
            '</div>' +
            '<div class="favorite-actions">' +
            '<button class="remove-fav" onclick="removeFromFavorites(\'' + item.id + '\')">取消收藏</button>' +
            '</div>' +
            '</div>';
    });
    html += '</div>';
    
    container.innerHTML = html;
}

function removeFromFavorites(productId) {
    FavoriteManager.removeFavorite(productId);
    showToast('已取消收藏');
    renderFavoritePage();
    updateFavoriteCount();
}

function formatTime(timestamp) {
    var date = new Date(timestamp);
    var year = date.getFullYear();
    var month = (date.getMonth() + 1).toString().padStart(2, '0');
    var day = date.getDate().toString().padStart(2, '0');
    return year + '-' + month + '-' + day;
}

document.addEventListener('DOMContentLoaded', function() {
    initFavoriteButtons();
    renderFavoritePage();
});
