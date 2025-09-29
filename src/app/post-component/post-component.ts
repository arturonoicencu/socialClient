import { Component, Input, signal } from '@angular/core';
import { Comment, Post } from '../types';
import { PostService } from '../post-service/post-service';
import { CookieService } from 'ngx-cookie-service';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'post-component',
  imports: [NgIf, NgFor, RouterLink],
  templateUrl: './post-component.html',
  styleUrl: './post-component.css',
})
export class PostComponent {
  likes = signal<number>(0);
  comments = signal<Comment[]>([]);
  liked = false;
  commentsOpen = false;
  @Input('post-data') postData: Post = { id: '', titolo: '', pubblicatoDa: '', descrizione: '', createdAt: new Date,groups:[] };

  constructor(private postService: PostService, private cookie: CookieService) {}

  likePost(ref: HTMLButtonElement) {
    this.postService.likePost(this.postData?.id, this.cookie.get('jwt')).subscribe((res) => {
      this.liked = true;
      this.likes.set(this.likes() + 1);
    });
  }

  ngOnInit() {
    this.postService.getLikes(this.postData?.id, this.cookie.get('jwt')).subscribe((res) => {
      this.likes.set(res.length);
    });
    console.log(this.postData)

    this.postService.getPostComments(this.postData.id, this.cookie.get('jwt')).subscribe((res) => {
      this.comments.set(res);
    });
  }

  addComment(ref: HTMLButtonElement | HTMLInputElement) {
    this.commentsOpen = true;
    this.postService
      .addComment(ref.value, this.postData.id, this.cookie.get('jwt'))
      .subscribe((res) => {
        ref.value = '';
        this.comments().push(res);
      });
  }
  getRelativeTime(createdAt: string | Date): string {
    const now = new Date();
    const created = new Date(createdAt);
    const diffMs = now.getTime() - created.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMinutes < 60) return `${diffMinutes} min fa`;
    else if (diffHours < 24) return `${diffHours} ore fa`;
    else return `${diffDays} giorni fa`;
  }
}
