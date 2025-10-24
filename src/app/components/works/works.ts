import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-works',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './works.html',
  styleUrls: ['./works.css']
})
export class Works {
  projectsList: any[] = [
    
    {
      title: 'Proyecto de grado',
      description: 'En estos momentos estoy desarollando una pagina web que trata sobre un tipo de gimnacio, donde tiene rutinas, calculadora de peso y tienda; si tienes alguna sugerencia no dudes en contactarme!',
   
      edit: false,
      
      links: []
      
    },
    
  ];

  toggleEdit(project: any) {
    project.edit = !project.edit;
  }

  saveProject(project: any) {
   
    project.edit = false;
  }
}
