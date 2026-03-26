var FavoriteManager = {
    STORAGE_KEY: 'favorite_products',
    
    getFavorites: function() {
        var favorites = localStorage.getItem(this.STORAGE_KEY);
        return favorites ? JSON.parse(favorites) : [];
    },
    
    saveFavorites: function(favorites) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(favorites));
    },
    
    addFavorite: function(productId, productName, productPrice, productImage) {
        var favorites = this.getFavorites();
        if (!this.isFavorite(productId)) {
            favorites.push({
                id: productId,
                name: productName,
                price: productPrice,
                image: productImage
            });
            this.saveFavorites(favorites);
            return true;
        }
        return false;
    },
    
    removeFavorite: function(productId) {
        var favorites = this.getFavorites();
        favorites = favorites.filter(function(item) {
            return item.id !== productId;
        });
        this.saveFavorites(favorites);
    },
    
    isFavorite: function(productId) {
        var favorites = this.getFavorites();
        return favorites.some(function(item) {
            return item.id === productId;
        });
    },
    
    getFavoriteCount: function() {
        return this.getFavorites().length;
    },
    
    toggleFavorite: function(productId, productName, productPrice, productImage) {
        if (this.isFavorite(productId)) {
            this.removeFavorite(productId);
            return false;
        } else {
            this.addFavorite(productId, productName, productPrice, productImage);
            return true;
        }
    }
};

function toggleFavorite(btn, productId, productName, productPrice, productImage) {
    var isFavorited = FavoriteManager.toggleFavorite(productId, productName, productPrice, productImage);
    
    if (isFavorited) {
        btn.classList.add('favorited');
        btn.innerHTML = '已收藏';
        alert('商品已添加到收藏！');
    } else {
        btn.classList.remove('favorited');
        btn.innerHTML = '收藏';
        alert('商品已取消收藏！');
    }
    
    updateFavoriteCount();
}

function updateFavoriteCount() {
    var count = FavoriteManager.getFavoriteCount();
    var countElements = document.querySelectorAll('.favorite-count');
    countElements.forEach(function(el) {
        el.textContent = count;
    });
}

function initFavoriteButtons() {
    var favoriteBtns = document.querySelectorAll('.favorite-btn');
    
    favoriteBtns.forEach(function(btn) {
        var productId = btn.getAttribute('data-product-id');
        var productName = btn.getAttribute('data-product-name');
        var productPrice = btn.getAttribute('data-product-price');
        var productImage = btn.getAttribute('data-product-image');
        
        if (FavoriteManager.isFavorite(productId)) {
            btn.classList.add('favorited');
            btn.innerHTML = '已收藏';
        }
        
        btn.onclick = function(e) {
            e.preventDefault();
            toggleFavorite(this, productId, productName, productPrice, productImage);
        };
    });
}

function renderFavoritesList() {
    var favorites = FavoriteManager.getFavorites();
    var container = document.getElementById('favorites-list');
    
    if (!container) return;
    
    if (favorites.length === 0) {
        container.innerHTML = '<div class="empty-favorites"><p>您还没有收藏任何商品</p><a href="index.html" class="go-shopping">去逛逛</a></div>';
        return;
    }
    
    var html = '<div class="favorites-list clearfix">';
    
    favorites.forEach(function(product) {
        html += `
            <div class="favorite-item">
                <div class="favorite-img">
                    <a href="商品介绍.html?id=${product.id}">
                        <img src="${product.image}" alt="${product.name}">
                    </a>
                </div>
                <div class="favorite-info">
                    <h3><a href="商品介绍.html?id=${product.id}">${product.name}</a></h3>
                    <p class="favorite-price">${product.price}</p>
                    <div class="favorite-actions">
                        <a href="购物车.html" class="add-to-cart">加入购物车</a>
                        <a href="javascript:void(0)" class="remove-favorite" data-product-id="${product.id}">取消收藏</a>
                    </div>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
    
    var removeBtns = container.querySelectorAll('.remove-favorite');
    removeBtns.forEach(function(btn) {
        btn.onclick = function() {
            var productId = this.getAttribute('data-product-id');
            if (confirm('确定要取消收藏该商品吗？')) {
                FavoriteManager.removeFavorite(productId);
                renderFavoritesList();
                updateFavoriteCount();
            }
        };
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initFavoriteButtons();
    updateFavoriteCount();
    
    if (document.getElementById('favorites-list')) {
        renderFavoritesList();
    }
});
