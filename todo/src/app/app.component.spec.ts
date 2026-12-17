import { TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      imports: [CommonModule, FormsModule]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should add non-empty tasks', () => {
    const app = TestBed.createComponent(AppComponent).componentInstance;
    app.addItem('  Wash the car  ');

    expect(app.model.items[app.model.items.length - 1].action).toBe('Wash the car');
    expect(app.model.items[app.model.items.length - 1].done).toBeFalse();
  });

  it('should not add an empty task', () => {
    const app = TestBed.createComponent(AppComponent).componentInstance;
    const itemCount = app.model.items.length;

    app.addItem('   ');

    expect(app.model.items.length).toBe(itemCount);
  });

  it('should include completed tasks in the list', () => {
    const app = TestBed.createComponent(AppComponent).componentInstance;
    const completedTask = app.model.items[0];
    completedTask.done = true;

    expect(app.getTodoItems()).toContain(completedTask);
  });

  it('should update the status without removing the task when checked', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;
    const checkbox = fixture.nativeElement.querySelector(
      'input[type="checkbox"]'
    ) as HTMLInputElement;
    const status = fixture.nativeElement.querySelector(
      'tbody tr td:nth-child(3)'
    ) as HTMLElement;

    expect(status.textContent).toContain('No');
    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(app.model.items[0].done).toBeTrue();
    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBe(4);
    expect(status.textContent).toContain('Yes');
  });
});
