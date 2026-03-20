var FavoriteManager = (function() {
    var STORAGE_KEY = 'favorite_products';

    function getFavorites() {
        var data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    }

    function saveFavorites(favorites) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }

    function isFavorite(productId) {
        var favorites = getFavorites();
        return favorites.some(function(item) {
            return item.id === productId;
        });
    }

    function addFavorite(product) {
        var favorites = getFavorites();
        if (!isFavorite(product.id)) {
            favorites.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image
            });
            saveFavorites(favorites);
            return true;
        }
        return false;
    }

    function removeFavorite(productId) {
        var favorites = getFavorites();
        var newFavorites = favorites.filter(function(item) {
            return item.id !== productId;
        });
        saveFavorites(newFavorites);
    }

    function toggleFavorite(product) {
        if (isFavorite(product.id)) {
            removeFavorite(product.id);
            return false;
        } else {
            addFavorite(product);
            return true;
        }
    }

    function getFavoriteCount() {
        return getFavorites().length;
    }

    function updateFavoriteButton(button, productId) {
        if (isFavorite(productId)) {
            button.classList.add('favorited');
            button.innerHTML = '♥ 已收藏';
        } else {
            button.classList.remove('favorited');
            button.innerHTML = '♡ 收藏';
        }
    }

    function updateFavoriteCount() {
        var countElements = document.querySelectorAll('.favorite-count');
        var count = getFavoriteCount();
        countElements.forEach(function(el) {
            el.textContent = count;
        });
    }

    return {
        getFavorites: getFavorites,
        isFavorite: isFavorite,
        addFavorite: addFavorite,
        removeFavorite: removeFavorite,
        toggleFavorite: toggleFavorite,
        getFavoriteCount: getFavoriteCount,
        updateFavoriteButton: updateFavoriteButton,
        updateFavoriteCount: updateFavoriteCount
    };
})();

var ProductData = {
    products: {
        'p001': { id: 'p001', name: 'HTC新渴望8系列', price: '1899', image: 'images/shopImg.jpg' },
        'p002': { id: 'p002', name: 'NFC蓝牙耳机', price: '149', image: 'images/shopImg.jpg' },
        'p003': { id: 'p003', name: 'Apple iPad mini 16G', price: '999', image: 'images/des_big.jpg' },
        'p004': { id: 'p004', name: '智能手表Pro', price: '599', image: 'images/shopImg.jpg' },
        'p005': { id: 'p005', name: '无线充电器', price: '89', image: 'images/shopImg.jpg' },
        'p006': { id: 'p006', name: '蓝牙音箱', price: '199', image: 'images/shopImg.jpg' },
        'p007': { id: 'p007', name: '移动电源10000mAh', price: '79', image: 'images/shopImg.jpg' },
        'p008': { id: 'p008', name: 'Type-C数据线', price: '29', image: 'images/shopImg.jpg' }
    },

    getProduct: function(id) {
        return this.products[id] || null;
    }
};

function initFavoriteButtons() {
    var buttons = document.querySelectorAll('.favorite-btn');
    buttons.forEach(function(btn) {
        var productId = btn.getAttribute('data-product-id');
        if (productId) {
            FavoriteManager.updateFavoriteButton(btn, productId);
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                var product = ProductData.getProduct(productId);
                if (product) {
                    var isNowFavorite = FavoriteManager.toggleFavorite(product);
                    FavoriteManager.updateFavoriteButton(btn, productId);
                    FavoriteManager.updateFavoriteCount();
                    if (isNowFavorite) {
                        showToast('已添加到收藏夹');
                    } else {
                        showToast('已从收藏夹移除');
                    }
                }
            });
        }
    });
    FavoriteManager.updateFavoriteCount();
}

function showToast(message) {
    var existingToast = document.querySelector('.favorite-toast');
    if (existingToast) {
        existingToast.remove();
    }
    var toast = document.createElement('div');
    toast.className = 'favorite-toast';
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

document.addEventListener('DOMContentLoaded', function() {
    initFavoriteButtons();
});
