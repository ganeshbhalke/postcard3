import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GaneshDashboardComponent } from './ganesh-dashboard.component';

describe('GaneshDashboardComponent', () => {
  let component: GaneshDashboardComponent;
  let fixture: ComponentFixture<GaneshDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GaneshDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GaneshDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
