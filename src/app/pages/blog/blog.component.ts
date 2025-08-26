import { Component, OnInit } from '@angular/core';
import { Blog, BlogService } from '../../services/blog.service';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { map, take } from 'rxjs';

@Component({
  selector: 'app-blog',
  imports: [CommonModule, NgFor, NgIf],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
  standalone: true

})
export class BlogComponent implements OnInit {
   blogs: Blog[] =[];
   isLoading = true;

   constructor(private blogService: BlogService) {}
 
   ngOnInit() {
      this.blogService.getBlogs().subscribe({
        next: (data) => {
          this.blogs = data.slice(0, 10);
          this.isLoading = false;
        },
        error: (error) => {
          console.log("err", error);
          this.isLoading = false;
        }
      })
   }

}
