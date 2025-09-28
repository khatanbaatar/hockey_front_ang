import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-safety',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './safety.component.html',
  styleUrl: './safety.component.css'
})
export class SafetyComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
