import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-referees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './referees.component.html',
  styleUrl: './referees.component.css'
})
export class RefereesComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
