import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedditCloneComponent } from './reddit-clone.component';

describe('RedditCloneComponent', () => {
  let component: RedditCloneComponent;
  let fixture: ComponentFixture<RedditCloneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RedditCloneComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedditCloneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
