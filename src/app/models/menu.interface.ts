export interface MenuItem {
  id: string;
  name: string;
  nameEn: string;
  route: string;
  icon?: string;
  children?: MenuItem[];
  description?: string;
  isActive?: boolean;
}

export interface PageContent {
  id: string;
  title: string;
  titleEn: string;
  content: string;
  contentEn: string;
  lastUpdated: string;
  images?: string[];
  documents?: {
    name: string;
    url: string;
    type: string;
  }[];
}
