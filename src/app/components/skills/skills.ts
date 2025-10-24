import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.css']
})
export class Skills {
  skillsList = [
    { name: 'HTML', level: 75 },
    { name: 'CSS', level: 40 },
    { name: 'TypeScript', level: 25 },
    { name: 'JavaScript', level: 45 },
    { name: 'Java', level: 35 },
    { name: 'Git', level: 60 },
    { name: 'Python', level: 40 },
  ];
}
