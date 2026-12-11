import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlertItemComponent } from './alert-item.component';

describe('AlertItemComponent', () => {
  let component: AlertItemComponent;
  let fixture: ComponentFixture<AlertItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AlertItemComponent);
    component = fixture.componentInstance;
    component.alert = {
      id: 1,
      attackType: 'Brute Force',
      severity: 'critical',
      status: 'open',
      ip: '45.12.8.9',
      timestamp: '2026-10-24T10:05:12Z',
      description: 'Multiple failed SSH logins.',
      notes: [],
    };
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
