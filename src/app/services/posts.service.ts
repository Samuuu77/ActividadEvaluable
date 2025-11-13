import { Injectable, signal, WritableSignal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}


@Injectable({
  providedIn: 'root'
})
export class PostsService {
private url = 'https://jsonplaceholder.typicode.com/posts';

postsSignal: WritableSignal<Post[]> = signal<Post[]>([]);
  constructor(private http: HttpClient) {
  
  this.http.get<Post[]>(this.url).subscribe({
    next: data => {
      console.log('Datos recibidos:', data);
      this.postsSignal.set(data);
    },
    error: err => console.error('Error cargando posts:', err)
    
  });
}
}
