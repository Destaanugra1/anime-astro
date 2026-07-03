const API_URL = import.meta.env.PUBLIC_API_URL || "https://anime-server-git-main-destas-projects-339d99ed.vercel.app/";

export async function request<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`);
    

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    const json = await response.json();
    
    return json.data;
}