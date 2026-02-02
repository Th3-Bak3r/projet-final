/**
 * Persistence utility to handle API with LocalStorage fallback.
 * Useful for projects that use Vite dev-server plugins for JSON persistence 
 * but need to work as static sites (e.g. on Netlify).
 */

export const persistence = {
    /**
     * Fetch data from an API endpoint with fallback to LocalStorage.
     * @param {string} endpoint - The API endpoint (e.g., '/api/users').
     * @param {string} storageKey - The LocalStorage key for fallback.
     * @returns {Promise<Array>} - The data list.
     */
    async get(endpoint, storageKey) {
        try {
            const response = await fetch(endpoint);
            const contentType = response.headers.get('content-type');
            
            // On Netlify, a 404 for an API endpoint might return index.html (text/html) with 200 OK
            // We must verify we actually got JSON.
            if (response.ok && contentType && contentType.includes('application/json')) {
                const data = await response.json();
                if (Array.isArray(data)) {
                    localStorage.setItem(storageKey, JSON.stringify(data));
                    return data;
                }
            }
            throw new Error('API not available or returned non-JSON');
        } catch (error) {
            console.warn(`API ${endpoint} failed, falling back to LocalStorage:`, error.message);
            const localData = localStorage.getItem(storageKey);
            return localData ? JSON.parse(localData) : [];
        }
    },

    /**
     * Save data to an API endpoint and LocalStorage.
     * @param {string} endpoint - The API endpoint.
     * @param {string} storageKey - The LocalStorage key.
     * @param {object} item - The item to save.
     * @param {boolean} atBeginning - Whether to add at the beginning or end.
     */
    async save(endpoint, storageKey, item, atBeginning = false) {
        // 1. Update LocalStorage immediately (Source of truth for static mode)
        const localData = JSON.parse(localStorage.getItem(storageKey) || '[]');
        if (atBeginning) {
            localData.unshift(item);
        } else {
            localData.push(item);
        }
        localStorage.setItem(storageKey, JSON.stringify(localData));

        // 2. Try to sync with API (Vite dev server)
        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(item),
            });
            
            const contentType = response.headers.get('content-type');
            if (!response.ok || !contentType || !contentType.includes('application/json')) {
                throw new Error('API save failed or returned non-JSON');
            }
            
            return { success: true, method: 'api' };
        } catch (error) {
            console.warn(`API ${endpoint} save failed, kept in LocalStorage only.`);
            return { success: true, method: 'local' };
        }
    },

    /**
     * Remove an item by ID.
     * @param {string} endpoint - The API endpoint (Note: API might not support DELETE yet).
     * @param {string} storageKey - The LocalStorage key.
     * @param {string} id - The ID to remove.
     * @param {string} idProp - The property name for ID (default: '_id').
     */
    async remove(endpoint, storageKey, id, idProp = '_id') {
        // Update LocalStorage
        const localData = JSON.parse(localStorage.getItem(storageKey) || '[]');
        const updated = localData.filter(item => item[idProp] !== id);
        localStorage.setItem(storageKey, JSON.stringify(updated));

        // Note: Currently the Vite middleware doesn't support DELETE.
        // We'd need to modify vite.config.js to support it if we want server-side deletion.
        // For now, we at least update LocalStorage.
        return { success: true };
    }
};
