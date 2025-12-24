const API_BASE = 'http://localhost:5174';

export function buildImageUrl(imageUrl?: string | null) {
    if (!imageUrl) return null;
    if (imageUrl.startsWith('http')) return imageUrl;
    // relative path /uploads/abc.jpg
    if (imageUrl.startsWith('/')) {
        const backendOrigin = API_BASE.replace(/\/$/, '');
        if (typeof window !== 'undefined' && window.location.origin === backendOrigin) {
            return imageUrl;
        }
        // otherwise prepend API_BASE
        return `${backendOrigin}${imageUrl}`;
    }
    return imageUrl;
}
