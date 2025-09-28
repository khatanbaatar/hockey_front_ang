import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent) },
  { path: 'structure', loadComponent: () => import('./pages/structure/structure.component').then(m => m.StructureComponent) },
  { path: 'infrastructure', loadComponent: () => import('./pages/infrastructure/infrastructure.component').then(m => m.InfrastructureComponent) },
  { path: 'training', loadComponent: () => import('./pages/training/training.component').then(m => m.TrainingComponent) },
  { path: 'teams', loadComponent: () => import('./pages/teams/teams.component').then(m => m.TeamsComponent) },
  { path: 'gallery', loadComponent: () => import('./pages/gallery/gallery.component').then(m => m.GalleryComponent) },
  { path: 'competitions', loadComponent: () => import('./pages/competitions/competitions.component').then(m => m.CompetitionsComponent) },
  { path: 'referees', loadComponent: () => import('./pages/referees/referees.component').then(m => m.RefereesComponent) },
  { path: 'rules', loadComponent: () => import('./pages/rules/rules.component').then(m => m.RulesComponent) },
  { path: 'statistics', loadComponent: () => import('./pages/statistics/statistics.component').then(m => m.StatisticsComponent) },
  { path: 'safety', loadComponent: () => import('./pages/safety/safety.component').then(m => m.SafetyComponent) },
  { path: 'national-team', loadComponent: () => import('./pages/national-team/national-team.component').then(m => m.NationalTeamComponent) },
  { path: 'history', loadComponent: () => import('./pages/history/history.component').then(m => m.HistoryComponent) },
  { path: '**', redirectTo: '' }
];
