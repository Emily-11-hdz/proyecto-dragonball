import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoFocusPage } from './todo-focus.page';

describe('TodoFocusPage', () => {
  let component: TodoFocusPage;
  let fixture: ComponentFixture<TodoFocusPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TodoFocusPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
