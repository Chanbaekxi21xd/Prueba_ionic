import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-posts',
  imports: [CommonModule],
  templateUrl: './posts.html',
  styleUrls: ['./posts.css']
})
export class PostsComponent implements OnInit {
  mensajes: any;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.mensajes = this.dataService.getPosts();
  }
}