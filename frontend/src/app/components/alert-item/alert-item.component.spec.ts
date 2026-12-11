import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AlertItemComponent } from './alert-item.component';

describe('AlertItemComponent', () => {
  let component: AlertItemComponent;
  let fixture: ComponentFixture<AlertItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertItemComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        {
          provide: AuthService,
          useValue: { isAdmin: () => true },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AlertItemComponent);
    component = fixture.componentInstance;
    component.alert = {
      id: 42,
      attackType: 'Brute Force',
      severity: 'critical',
      status: 'open',
      ip: '45.12.8.9',
      timestamp: '2026-10-24T10:05:12Z',
      description: 'Multiple failed SSH logins.',
      notes: [],
    };
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('renders alert details and emits view and remove events', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Brute Force');
    expect(el.textContent).toContain('45.12.8.9');
    expect(el.textContent).toContain('Critical');

    let viewedId: number | undefined;
    let removedId: number | undefined;
    component.view.subscribe((id) => (viewedId = id));
    component.remove.subscribe((id) => (removedId = id));

    const buttons = Array.from(el.querySelectorAll('button'));
    buttons[0].click();
    buttons[1].click();

    expect(viewedId).toBe(42);
    expect(removedId).toBe(42);
  });
});
