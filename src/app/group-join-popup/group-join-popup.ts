import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Group } from '../types';
import { CookieService } from 'ngx-cookie-service';
import { GroupService } from '../groupService/group-service';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor, NgClass } from '@angular/common';

@Component({
  selector: 'group-join-popup',
  imports: [FormsModule, NgIf, NgFor, NgClass],
  templateUrl: './group-join-popup.html',
  styleUrls: ['./group-join-popup.css'],
})
export class GroupJoinPopupComponent implements OnInit {
  @Output() closePopup = new EventEmitter<void>();
  @Output() joined = new EventEmitter<Group>();

  allGroups: Group[] = [];
  filteredGroups: Group[] = [];
  joinedGroupIds: Set<string> = new Set();
  searchTerm: string = '';
  jwt: string = '';

  constructor(private groupService: GroupService, private cookies: CookieService) {}

  ngOnInit() {
    this.jwt = this.cookies.get('jwt') || '';
    this.loadGroups();
  }

  loadGroups() {
    this.groupService.getGroups(this.jwt).subscribe((groups) => {
      this.allGroups = groups;
      
      this.joinedGroupIds = new Set(groups.filter((g) => g.isMember).map((g) => g.id!));
      this.filterGroups();
    });
  }

  filterGroups() {
    const term = this.searchTerm.toLowerCase();
    this.filteredGroups = this.allGroups.filter(
      (g) => g.name && g.name.toLowerCase().includes(term) && !this.joinedGroupIds.has(g.id!)
    );
    
  }

  joinGroup(group: Group) {
    if (!group.id) return;

    this.groupService.joinGroup(group.id, this.jwt).subscribe({
      next: (res) => {
        this.joinedGroupIds.add(group.id!);
        group.isMember = true;

        this.filterGroups();

        this.joined.emit(group);
      },
      error: (err) => {
        console.error('Errore joinGroup:', err);
      },
    });
  }

  isMember(group: Group): boolean {
    return this.joinedGroupIds.has(group.id!);
  }
}
