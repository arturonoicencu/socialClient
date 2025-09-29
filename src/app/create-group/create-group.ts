import { Component, EventEmitter, Output } from '@angular/core';
import { GroupService } from '../groupService/group-service';
import { CookieService } from 'ngx-cookie-service';
import { Group } from '../types';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'group-create-popup',
  imports:[ReactiveFormsModule,FormsModule,NgIf],
  templateUrl: './create-group.html',
  styleUrls: ['./create-group.css'],
})
export class CreateGroup {
  @Output() created = new EventEmitter<any>();
  @Output() closePopup = new EventEmitter<void>();

  model:Group= {
    name: '',
    descrizione: ''
  };

  submitting = false;

  constructor(private groupService: GroupService,private cookie:CookieService) {}

  createGroup() {
    if (!this.model.name || this.model.name.length < 3) return;
    this.submitting = true;

    this.groupService.createGroup(this.model,this.cookie.get("jwt")).subscribe({
      next: (res) => {
        this.submitting = false;
        this.created.emit(res);
      
      },
      error: (err) => {
        this.submitting = false;
        console.error('Errore creazione gruppo', err);
      }
    });
  }

  close() {
    this.closePopup.emit();
  }
}
