// 收藏功能核心模块 - 使用 localStorage 存储
(function() {
    'use strict';

    // 存储键名
    const STORAGE_KEY = 'shop_favorites';

    /**
     * 获取所有收藏的商品ID列表
     * @returns {Array} 收藏的商品ID数组
     */
    function getFavorites() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('获取收藏数据失败:', e);
            return [];
        }
    }

    /**
     * 保存收藏列表到 localStorage
     * @param {Array} favorites 收藏的商品ID数组
     */
    function saveFavorites(favorites) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
        } catch (e) {
            console.error('保存收藏数据失败:', e);
        }
    }

    /**
     * 检查商品是否已收藏
     * @param {string} productId 商品ID
     * @returns {boolean} 是否已收藏
     */
    function isFavorited(productId) {
        const favorites = getFavorites();
        return favorites.includes(productId);
    }

    /**
     * 添加商品到收藏
     * @param {string} productId 商品ID
     * @returns {boolean} 操作是否成功
     */
    function addFavorite(productId) {
        if (!productId) return false;
        const favorites = getFavorites();
        if (!favorites.includes(productId)) {
            favorites.push(productId);
            saveFavorites(favorites);
            return true;
        }
        return false;
    }

    /**
     * 从收藏中移除商品
     * @param {string} productId 商品ID
     * @returns {boolean} 操作是否成功
     */
    function removeFavorite(productId) {
        if (!productId) return false;
        let favorites = getFavorites();
        const index = favorites.indexOf(productId);
        if (index > -1) {
            favorites.splice(index, 1);
            saveFavorites(favorites);
            return true;
        }
        return false;
    }

    /**
     * 切换商品收藏状态
     * @param {string} productId 商品ID
     * @returns {boolean} 切换后的收藏状态
     */
    function toggleFavorite(productId) {
        if (isFavorited(productId)) {
            removeFavorite(productId);
            return false;
        } else {
            addFavorite(productId);
            return true;
        }
    }

    /**
     * 获取收藏数量
     * @returns {number} 收藏商品数量
     */
    function getFavoriteCount() {
        return getFavorites().length;
    }

    /**
     * 清空所有收藏
     */
    function clearFavorites() {
        saveFavorites([]);
    }

    // 暴露到全局
    window.Favorites = {
        get: getFavorites,
        add: addFavorite,
        remove: removeFavorite,
        toggle: toggleFavorite,
        isFavorited: isFavorited,
        getCount: getFavoriteCount,
        clear: clearFavorites
    };

})();
