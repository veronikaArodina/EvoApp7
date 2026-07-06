import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  
  constructor(
    public title: Title,
    private meta: Meta
  ) {}

  ngOnInit(): void {
    this.title.setTitle('Desk Page');
    this.meta.addTag({ 
      name: 'og:desc', 
      content: 'root_desc' 
    });
    console.log('Текущий Title:', this.title.getTitle());
  }
}