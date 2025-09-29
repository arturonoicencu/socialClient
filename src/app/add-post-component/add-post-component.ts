import { Component, Input } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  ɵInternalFormsSharedModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { PostService } from '../post-service/post-service';
import { JWT, Post } from '../types';
import { jwtDecode } from 'jwt-decode';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

@Component({
  selector: 'add-post-component',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './add-post-component.html',
  styleUrl: './add-post-component.css',
})
export class AddPostComponent {
  @Input('posts') posts: Post[] = [];
  token = '';
  form = new FormGroup({
    titolo: new FormControl('', [Validators.required, Validators.maxLength(100)]),
    descrizione: new FormControl('', [Validators.required]),
  });

  constructor(
    private postService: PostService,
    private cookie: CookieService,
    private navigator: Router
  ) {}

  ngOnInit() {
    this.token = this.cookie.get('jwt');
  }

  addPost() {
    const { username } = jwtDecode<JWT>(this.token);
    this.postService
      .addPost({
        titolo: this.titolo?.value,
        descrizione: this.descrizione?.value,
        pubblicatoDa: username,
        createdAt:new Date()
      })
      .subscribe((res) => {
        this.posts.push(res);
      });

    this.form.reset();
  }

  get titolo() {
    return this.form.get('titolo');
  }
  get descrizione() {
    return this.form.get('descrizione');
  }
}
