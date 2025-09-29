import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupJoinPopupComponent } from './group-join-popup';

describe('GroupJoinPopup', () => {
  let component: GroupJoinPopupComponent;
  let fixture: ComponentFixture<GroupJoinPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupJoinPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupJoinPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
