import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { MenuItem, PageContent } from '../models/menu.interface';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private apiUrl = 'http://localhost:3000/api'; // Backend API URL

  constructor(private http: HttpClient) { }

  getMenuItems(): Observable<MenuItem[]> {
    // For now, return mock data. Later this will be replaced with actual API call
    return of(this.getMockMenuItems());
  }

  getPageContent(pageId: string): Observable<PageContent> {
    // For now, return mock data. Later this will be replaced with actual API call
    return of(this.getMockPageContent(pageId));
  }

  private getMockMenuItems(): MenuItem[] {
    return [
      {
        id: 'about',
        name: 'Бидний тухай',
        nameEn: 'About Us',
        route: '/about',
        icon: 'info-circle'
      },
      {
        id: 'structure',
        name: 'Бүтэц зохион байгуулалт',
        nameEn: 'Structure & Organization',
        route: '/structure',
        icon: 'sitemap',
        children: [
          {
            id: 'federation-structure',
            name: 'Холбооны бүтэц',
            nameEn: 'Federation Structure',
            route: '/structure/federation'
          },
          {
            id: 'positions',
            name: 'Албан тушаал, чиг үүрэг',
            nameEn: 'Positions & Responsibilities',
            route: '/structure/positions'
          }
        ]
      },
      {
        id: 'infrastructure',
        name: 'Дэд бүтэц',
        nameEn: 'Infrastructure',
        route: '/infrastructure',
        icon: 'building'
      },
      {
        id: 'training',
        name: 'Сургалт, семинар',
        nameEn: 'Training & Seminars',
        route: '/training',
        icon: 'graduation-cap',
        children: [
          {
            id: 'coaches',
            name: 'Дасгалжуулагч',
            nameEn: 'Coaches',
            route: '/training/coaches'
          },
          {
            id: 'referees',
            name: 'Шүүгч',
            nameEn: 'Referees',
            route: '/training/referees'
          },
          {
            id: 'children',
            name: 'Хүүхэд',
            nameEn: 'Children',
            route: '/training/children'
          },
          {
            id: 'youth',
            name: 'Залуучууд',
            nameEn: 'Youth',
            route: '/training/youth'
          },
          {
            id: 'clubs',
            name: 'Клуб',
            nameEn: 'Clubs',
            route: '/training/clubs'
          },
          {
            id: 'federations',
            name: 'Холбоод',
            nameEn: 'Federations',
            route: '/training/federations'
          },
          {
            id: 'education',
            name: 'Боловсрол',
            nameEn: 'Education',
            route: '/training/education'
          },
          {
            id: 'international',
            name: 'Олон улсын',
            nameEn: 'International',
            route: '/training/international'
          }
        ]
      },
      {
        id: 'teams',
        name: 'Багууд',
        nameEn: 'Teams',
        route: '/teams',
        icon: 'users'
      },
      {
        id: 'gallery',
        name: 'Галлерай',
        nameEn: 'Gallery',
        route: '/gallery',
        icon: 'images'
      },
      {
        id: 'competitions',
        name: 'Тэмцээний төлөвлөгөө',
        nameEn: 'Competition Schedule',
        route: '/competitions',
        icon: 'calendar'
      },
      {
        id: 'referees',
        name: 'Шүүгчид',
        nameEn: 'Referees',
        route: '/referees',
        icon: 'gavel'
      },
      {
        id: 'rules',
        name: 'Дүрэм журам',
        nameEn: 'Rules & Regulations',
        route: '/rules',
        icon: 'book'
      },
      {
        id: 'statistics',
        name: 'Статистик',
        nameEn: 'Statistics',
        route: '/statistics',
        icon: 'chart-bar'
      },
      {
        id: 'safety',
        name: 'ХАБ',
        nameEn: 'OHS',
        route: '/safety',
        icon: 'shield-alt'
      },
      {
        id: 'national-team',
        name: 'Үндэсний шигшээ баг',
        nameEn: 'National Team',
        route: '/national-team',
        icon: 'flag'
      },
      {
        id: 'history',
        name: 'Түүхэн замнал',
        nameEn: 'History',
        route: '/history',
        icon: 'history'
      }
    ];
  }

  private getMockPageContent(pageId: string): PageContent {
    const mockContent: { [key: string]: PageContent } = {
      'about': {
        id: 'about',
        title: 'Бидний тухай',
        titleEn: 'About Us',
        content: 'Монголын хоккейн холбоо нь 1990 онд байгуулагдсан бөгөөд улс даяар хоккейн спортыг хөгжүүлэх, тамирчдыг бэлтгэх, тэмцээн зохион байгуулах зэрэг үүрэг гүйцэтгэдэг.',
        contentEn: 'The Mongolian Hockey Federation was established in 1990 and is responsible for developing hockey sports nationwide, training athletes, and organizing competitions.',
        lastUpdated: '2024-01-15',
        images: ['/assets/images/about-1.jpg', '/assets/images/about-2.jpg']
      },
      'structure': {
        id: 'structure',
        title: 'Бүтэц зохион байгуулалт',
        titleEn: 'Structure & Organization',
        content: 'Холбооны удирдлагын бүтэц, албан тушаал, чиг үүрэг зэргийг энд дэлгэрэнгүй танилцуулна.',
        contentEn: 'The federation management structure, positions, and responsibilities are detailed here.',
        lastUpdated: '2024-01-10'
      }
    };

    return mockContent[pageId] || {
      id: pageId,
      title: 'Хуудас олдсонгүй',
      titleEn: 'Page Not Found',
      content: 'Энэ хуудас одоогоор бэлэн болоогүй байна.',
      contentEn: 'This page is not yet ready.',
      lastUpdated: new Date().toISOString().split('T')[0]
    };
  }
}
