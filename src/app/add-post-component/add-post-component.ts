import { Component, Input } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { PostService } from '../post-service/post-service';
import { JWT, Post, Group } from '../types';
import { jwtDecode } from 'jwt-decode';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { CreateGroup } from '../create-group/create-group';
import { GroupService } from '../groupService/group-service';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'add-post-component',
  imports: [ReactiveFormsModule, FormsModule, NgIf, NgFor, CreateGroup],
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

  protected placeholder: string | undefined = 'Post something...';

  groupSearch = '';
  allGroups: Group[] = [];
  filteredGroups: Group[] = [];
  selectedGroups: Group[] = [];

  protected showCreateGroup = false;

  constructor(
    private postService: PostService,
    private groupService: GroupService,
    private cookie: CookieService,
    private navigator: Router
  ) {}

  ngOnInit() {
    this.token = this.cookie.get('jwt');

    this.groupService.getGroups(this.cookie.get('jwt')).subscribe((res) => {
      this.allGroups = res;
    });
  }

  protected randPlchld(): string {
    const placeholders = [
      'Condividi i tuoi pensieri!',
      'Scrivi il tuo post!',
      'Hai idee? Postale!',
      'Inizia un nuovo post!',
      'Esprimiti qui!',
      'Condividi i tuoi consigli!',
      'Racconta la tua storia!',
      'Crea un post!',
      'Aggiungi la tua voce!',
      'Partecipa alla conversazione!',
    ];
    const index = Math.floor(Math.random() * placeholders.length);
    return placeholders[index];
  }

  searchGroups(ref: HTMLInputElement) {
    const search = ref.value.toLowerCase();
    this.filteredGroups = this.allGroups.filter(
      (g) =>
        g?.name?.toLowerCase()?.includes(search) &&
        !this.selectedGroups.find((sel) => sel.id === g.id)
    );
    ref.value = ""
  }

  selectGroup(group: Group) {
    this.selectedGroups.push(group);
    this.groupSearch = '';
    this.filteredGroups = [];
  }

  removeGroup(group: Group) {
    this.selectedGroups = this.selectedGroups.filter((g) => g.id !== group.id);
  }

  addPost() {
    const { username } = jwtDecode<JWT>(this.token);

    const payload: Post = {
      titolo: this.titolo?.value!,
      descrizione: this.descrizione?.value!,
      pubblicatoDa: username,
      createdAt: new Date(),
      groups: this.selectedGroups,
    };

    this.postService.addPost(payload).subscribe((res) => {
      console.log('Post creato con gruppi:', this.selectedGroups);
      this.posts.push(res);
    });

    this.form.reset();
    this.placeholder = this.randPlchld();
    this.selectedGroups = [];
  }

  get titolo() {
    return this.form.get('titolo');
  }
  get descrizione() {
    return this.form.get('descrizione');
  }

  onGroupCreated(group: Group) {
    this.showCreateGroup = false;
    this.allGroups.push(group);
  }
}
