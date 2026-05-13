export const fetchPhotos = async (page, limit = 4) => {
  try {
    const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
    
    if (!response.ok) {
      throw new Error("Помилка при завантаженні даних");
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Помилка API:", error);
    return [];
  }
};