// 收藏功能模块 - 使用 localStorage 存储
(function() {
    'use strict';

    const STORAGE_KEY = 'ecommerce_favorites';

    // 获取收藏列表
    function getFavorites() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('获取收藏数据失败:', e);
            return [];
        }
    }

    // 保存收藏列表
    function saveFavorites(favorites) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
        } catch (e) {
            console.error('保存收藏数据失败:', e);
        }
    }

    // 添加收藏
    function addFavorite(product) {
        const favorites = getFavorites();
        const exists = favorites.some(item => item.id === product.id);
        if (!exists) {
            favorites.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                addTime: Date.now()
            });
            saveFavorites(favorites);
        }
        return !exists;
    }

    // 移除收藏
    function removeFavorite(productId) {
        let favorites = getFavorites();
        const originalLength = favorites.length;
        favorites = favorites.filter(item => item.id !== productId);
        saveFavorites(favorites);
        return favorites.length < originalLength;
    }

    // 判断是否已收藏
    function isFavorite(productId) {
        const favorites = getFavorites();
        return favorites.some(item => item.id === productId);
    }

    // 切换收藏状态
    function toggleFavorite(product) {
        if (isFavorite(product.id)) {
            removeFavorite(product.id);
            return false;
        } else {
            addFavorite(product);
            return true;
        }
    }

    // 获取收藏数量
    function getFavoriteCount() {
        return getFavorites().length;
    }

    // 更新收藏按钮状态
    function updateFavoriteButton(btn, productId) {
        const favorited = isFavorite(productId);
        if (favorited) {
            btn.classList.add('favorited');
            btn.innerHTML = '&#10084; 已收藏';
        } else {
            btn.classList.remove('favorited');
            btn.innerHTML = '&#9825; 收藏';
        }
    }

    // 创建收藏按钮
    function createFavoriteButton(product) {
        const btn = document.createElement('button');
        btn.className = 'favorite-btn';
        btn.setAttribute('data-product-id', product.id);
        
        updateFavoriteButton(btn, product.id);
        
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const isNowFavorited = toggleFavorite(product);
            updateFavoriteButton(btn, product.id);
            
            // 触发自定义事件
            window.dispatchEvent(new CustomEvent('favoriteChanged', {
                detail: { productId: product.id, isFavorited: isNowFavorited }
            }));
        });
        
        return btn;
    }

    // 初始化商品卡片收藏按钮
    function initProductCards() {
        const shopItems = document.querySelectorAll('.shop_item, .item');
        shopItems.forEach((item, index) => {
            const imgEl = item.querySelector('img');
            const nameEl = item.querySelector('h3, p a');
            const priceEl = item.querySelector('p');
            
            if (imgEl && nameEl) {
                const product = {
                    id: 'product_' + index,
                    name: nameEl.textContent.trim(),
                    price: priceEl ? priceEl.textContent.trim() : '',
                    image: imgEl.getAttribute('src')
                };
                
                // 检查是否已有收藏按钮
                if (!item.querySelector('.favorite-btn')) {
                    const favBtn = createFavoriteButton(product);
                    item.style.position = 'relative';
                    item.appendChild(favBtn);
                }
            }
        });
    }

    // 导出到全局
    window.Favorites = {
        getFavorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        toggleFavorite,
        getFavoriteCount,
        updateFavoriteButton,
        createFavoriteButton,
        initProductCards
    };

    // DOM 加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initProductCards);
    } else {
        initProductCards();
    }
})();
