import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';


export interface Blog {
  id: number;
  title: string;
  content: string;
  body: string;
  author: string;
}

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
  constructor(private https: HttpClient) { }
  getBlogs(): Observable<Blog[]> {
    return this.https.get<Blog[]>(this.apiUrl)
  }


}

