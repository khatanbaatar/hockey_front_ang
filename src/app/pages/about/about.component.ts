import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuService } from '../../services/menu.service';
import { PageContent } from '../../models/menu.interface';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnInit {
  pageContent: PageContent | null = null;
  loading = true;

  constructor(private menuService: MenuService) {}

  ngOnInit() {
    this.loadPageContent();
  }

  loadPageContent() {
    this.menuService.getPageContent('about').subscribe(content => {
      this.pageContent = content;
      this.loading = false;
    });
  }
}
