import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RewaComponent } from './rewa.component';

describe('RewaComponent', () => {
  let component: RewaComponent;
  let fixture: ComponentFixture<RewaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RewaComponent]
    });
    fixture = TestBed.createComponent(RewaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
