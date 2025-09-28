import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-national-team',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './national-team.component.html',
  styleUrl: './national-team.component.css'
})
export class NationalTeamComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
