import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostsService } from '../../services/posts.service';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.component.html',
  
})
export class ChildComponent {
  constructor(public postService: PostsService) {}
  
  totalPosts = computed(() => this.postService.postsSignal().length);

}
