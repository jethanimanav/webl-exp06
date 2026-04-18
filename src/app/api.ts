import { Injectable } from '@angular/core';

export interface ApiItem {
  id: number;
  title: string;
  body: string;
}

interface ApiResponseItem {
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  async getItems(): Promise<ApiItem[]> {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');

    if (!response.ok) {
      throw new Error('Failed to load items');
    }

    const items = (await response.json()) as ApiResponseItem[];

    return items.map((item) => ({
      id: item.id,
      title: `Sample Title ${item.id}`,
      body: `This is the English description for sample post ${item.id}. It was fetched from the API and formatted to keep the content clear and readable.`,
    }));
  }
}
