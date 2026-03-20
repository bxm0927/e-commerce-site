/**
 * 商品收藏功能模块
 * 使用localStorage存储收藏商品ID
 */
var Favorite = (function() {
    var STORAGE_KEY = 'favorite_products';
    var products = [
        { id: 1, name: 'HTC新渴望8系列', price: '1899元', img: 'images/shopImg.jpg' },
        { id: 2, name: 'HTC新渴望8系列', price: '1899元', img: 'images/shopImg.jpg' },
        { id: 3, name: 'HTC新渴望8系列', price: '1899元', img: 'images/shopImg.jpg' },
        { id: 4, name: 'HTC新渴望8系列', price: '1899元', img: 'images/shopImg.jpg' },
        { id: 5, name: 'NFC技术一碰轻松配对！接触屏幕', price: '￥149.00', img: 'images/shopImg.jpg' },
        { id: 6, name: 'NFC技术一碰轻松配对！接触屏幕', price: '￥149.00', img: 'images/shopImg.jpg' },
        { id: 7, name: 'NFC技术一碰轻松配对！接触屏幕', price: '￥149.00', img: 'images/shopImg.jpg' },
        { id: 8, name: 'NFC技术一碰轻松配对！接触屏幕', price: '￥149.00', img: 'images/shopImg.jpg' },
        { id: 9, name: 'HTC新渴望8系列', price: '1899元', img: 'images/shopImg.jpg' },
        { id: 10, name: 'HTC新渴望8系列', price: '1899元', img: 'images/shopImg.jpg' },
        { id: 11, name: 'HTC新渴望8系列', price: '1899元', img: 'images/shopImg.jpg' },
        { id: 12, name: 'HTC新渴望8系列', price: '1899元', img: 'images/shopImg.jpg' },
        { id: 13, name: 'NFC技术一碰轻松配对！接触屏幕', price: '￥149.00', img: 'images/shopImg.jpg' },
        { id: 14, name: 'NFC技术一碰轻松配对！接触屏幕', price: '￥149.00', img: 'images/shopImg.jpg' },
        { id: 15, name: 'NFC技术一碰轻松配对！接触屏幕', price: '￥149.00', img: 'images/shopImg.jpg' },
        { id: 16, name: 'NFC技术一碰轻松配对！接触屏幕', price: '￥149.00', img: 'images/shopImg.jpg' }
    ];

    // 兼容性辅助函数
    function hasClass(element, className) {
        if (element.classList) {
            return element.classList.contains(className);
        } else {
            return new RegExp('(^| )' + className + '( |$)', 'gi').test(element.className);
        }
    }

    function addClass(element, className) {
        if (element.classList) {
            element.classList.add(className);
        } else {
            element.className += ' ' + className;
        }
    }

    function removeClass(element, className) {
        if (element.classList) {
            element.classList.remove(className);
        } else {
            element.className = element.className.replace(new RegExp('(^|\\b)' + className.split(' ').join('|') + '(\\b|$)', 'gi'), ' ');
        }
    }

    function getDataset(element, key) {
        if (element.dataset) {
            return element.dataset[key];
        } else {
            return element.getAttribute('data-' + key.replace(/([A-Z])/g, '-$1').toLowerCase());
        }
    }

    function getClosest(element, selector) {
        var matchesFn;
        ['matches','webkitMatchesSelector','mozMatchesSelector','msMatchesSelector','oMatchesSelector'].some(function(fn) {
            if (typeof document.body[fn] == 'function') {
                matchesFn = fn;
                return true;
            }
            return false;
        });
        var parent;
        while (element) {
            parent = element.parentElement;
            if (parent && parent[matchesFn](selector)) {
                return parent;
            }
            element = parent;
        }
        return null;
    }

    // 核心功能函数
    function getFavorites() {
        var favorites = localStorage.getItem(STORAGE_KEY);
        return favorites ? JSON.parse(favorites) : [];
    }

    function saveFavorites(favorites) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }

    function isFavorite(productId) {
        var favorites = getFavorites();
        return favorites.indexOf(productId) !== -1;
    }

    function addFavorite(productId) {
        var favorites = getFavorites();
        if (!isFavorite(productId)) {
            favorites.push(productId);
            saveFavorites(favorites);
        }
        return favorites;
    }

    function removeFavorite(productId) {
        var favorites = getFavorites();
        var index = favorites.indexOf(productId);
        if (index !== -1) {
            favorites.splice(index, 1);
            saveFavorites(favorites);
        }
        return favorites;
    }

    function toggleFavorite(productId) {
        if (isFavorite(productId)) {
            removeFavorite(productId);
            return false;
        } else {
            addFavorite(productId);
            return true;
        }
    }

    function getFavoriteProducts() {
        var favorites = getFavorites();
        return products.filter(function(product) {
            return favorites.indexOf(product.id) !== -1;
        });
    }

    function getProductById(productId) {
        for (var i = 0; i < products.length; i++) {
            if (products[i].id === productId) {
                return products[i];
            }
        }
        return null;
    }

    function getCount() {
        return getFavorites().length;
    }

    function updateFavoriteBtn(btn, productId) {
        if (isFavorite(productId)) {
            addClass(btn, 'favorited');
            btn.innerHTML = '❤ 已收藏';
        } else {
            removeClass(btn, 'favorited');
            btn.innerHTML = '☆ 收藏';
        }
    }

    function bindEvents() {
        document.addEventListener('click', function(e) {
            var target = e.target || e.srcElement;
            
            if (target && hasClass(target, 'favorite-btn')) {
                e.preventDefault();
                var productId = parseInt(getDataset(target, 'productId'));
                var isFavorited = toggleFavorite(productId);
                
                if (isFavorited) {
                    addClass(target, 'favorited');
                    target.innerHTML = '❤ 已收藏';
                    alert('收藏成功！');
                } else {
                    removeClass(target, 'favorited');
                    target.innerHTML = '☆ 收藏';
                    alert('已取消收藏！');
                }
                
                updateFavoriteCount();
            }
            
            if (target && hasClass(target, 'remove-favorite')) {
                e.preventDefault();
                var productId = parseInt(getDataset(target, 'productId'));
                removeFavorite(productId);
                alert('已取消收藏！');
                
                var item = getClosest(target, '.favorite-item');
                if (item) {
                    item.style.opacity = '0';
                    setTimeout(function() {
                        if (item.parentNode) {
                            item.parentNode.removeChild(item);
                        }
                        updateFavoriteCount();
                        checkEmpty();
                    }, 300);
                }
            }
        });
    }

    function updateFavoriteCount() {
        var countEl = document.querySelector('.favorite-count');
        if (countEl) {
            countEl.textContent = getCount();
        }
    }

    function checkEmpty() {
        var container = document.querySelector('.favorite-list');
        var emptyTip = document.querySelector('.empty-tip');
        if (container && container.children.length === 0) {
            if (!emptyTip) {
                var tip = document.createElement('div');
                tip.className = 'empty-tip';
                tip.innerHTML = '<p>暂无收藏商品</p><p><a href="index.html" style="color:#1D7AD9;">去逛逛商品</a></p>';
                container.parentNode.appendChild(tip);
            }
        }
    }

    function initFavoriteButtons() {
        var buttons = document.querySelectorAll('.favorite-btn');
        for (var i = 0; i < buttons.length; i++) {
            var btn = buttons[i];
            var productId = parseInt(getDataset(btn, 'productId'));
            updateFavoriteBtn(btn, productId);
        }
    }

    function init() {
        bindEvents();
        updateFavoriteCount();
        initFavoriteButtons();
    }

    return {
        init: init,
        isFavorite: isFavorite,
        toggleFavorite: toggleFavorite,
        addFavorite: addFavorite,
        removeFavorite: removeFavorite,
        getFavorites: getFavorites,
        getFavoriteProducts: getFavoriteProducts,
        getCount: getCount,
        getProductById: getProductById,
        updateFavoriteBtn: updateFavoriteBtn
    };
})();

document.addEventListener('DOMContentLoaded', function() {
    Favorite.init();
});