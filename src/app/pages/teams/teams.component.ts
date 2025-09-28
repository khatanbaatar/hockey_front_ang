import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.css'
})
export class TeamsComponent implements OnInit {
  teams = [
    {
      id: 1,
      name: 'Улаанбаатар Хоккейн Клуб',
      nameEn: 'Ulaanbaatar Hockey Club',
      city: 'Улаанбаатар',
      founded: 2010,
      players: 25,
      coach: 'Б.Ганбаатар',
      achievements: ['2023 оны аварга', '2022 оны дэд аварга']
    },
    {
      id: 2,
      name: 'Дархан Хоккейн Клуб',
      nameEn: 'Darkhan Hockey Club',
      city: 'Дархан',
      founded: 2012,
      players: 22,
      coach: 'Ц.Батбаяр',
      achievements: ['2021 оны аварга']
    },
    {
      id: 3,
      name: 'Эрдэнэт Хоккейн Клуб',
      nameEn: 'Erdenet Hockey Club',
      city: 'Эрдэнэт',
      founded: 2015,
      players: 20,
      coach: 'Л.Мөнхбаяр',
      achievements: ['2020 оны дэд аварга']
    },
    {
      id: 4,
      name: 'Ховд Хоккейн Клуб',
      nameEn: 'Khovd Hockey Club',
      city: 'Ховд',
      founded: 2018,
      players: 18,
      coach: 'С.Батбаяр',
      achievements: []
    }
  ];

  // Computed properties
  get totalTeams(): number {
    return this.teams.length;
  }

  get totalPlayers(): number {
    return this.teams.reduce((sum, team) => sum + team.players, 0);
  }

  get successfulTeams(): number {
    return this.teams.filter(team => team.achievements.length > 0).length;
  }

  get totalCities(): number {
    return new Set(this.teams.map(team => team.city)).size;
  }

  constructor() { }

  ngOnInit(): void {
  }

}
