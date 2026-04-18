import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiItem, ApiService } from '../api';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './items.html',
  styleUrls: ['./items.css'],
})
export class ItemsComponent implements OnInit {
  readonly items = signal<ApiItem[]>([]);
  readonly isLoading = signal(true);
  readonly error = signal('');
  private readonly apiService = inject(ApiService);

  async ngOnInit() {
    try {
      this.items.set((await this.apiService.getItems()).slice(0, 10));
    } catch (error) {
      console.error(error);
      this.error.set('Could not load items right now.');
    } finally {
      this.isLoading.set(false);
    }
  }
}
