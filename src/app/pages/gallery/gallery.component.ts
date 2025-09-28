import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent implements OnInit {
  photos = [
    { id: 1, title: 'Тэмцээний зураг 1', category: 'competition', url: '/assets/images/gallery/comp1.jpg' },
    { id: 2, title: 'Тэмцээний зураг 2', category: 'competition', url: '/assets/images/gallery/comp2.jpg' },
    { id: 3, title: 'Тамирчдын зураг 1', category: 'players', url: '/assets/images/gallery/player1.jpg' },
    { id: 4, title: 'Тамирчдын зураг 2', category: 'players', url: '/assets/images/gallery/player2.jpg' },
    { id: 5, title: 'Сургалтын зураг 1', category: 'training', url: '/assets/images/gallery/training1.jpg' },
    { id: 6, title: 'Сургалтын зураг 2', category: 'training', url: '/assets/images/gallery/training2.jpg' }
  ];

  selectedCategory = 'all';

  constructor() { }

  ngOnInit(): void {
  }

  get filteredPhotos() {
    if (this.selectedCategory === 'all') {
      return this.photos;
    }
    return this.photos.filter(photo => photo.category === this.selectedCategory);
  }

}
