export function setJSON(key: string, value: unknown) {
    localStorage.setItem(key, JSON.stringify(value))
}

export function getJSON<T>(key: string): T | null {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null  
}

export function remove(key: string) {
    localStorage.removeItem(key);
}