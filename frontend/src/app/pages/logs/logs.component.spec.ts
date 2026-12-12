import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { LogsComponent } from './logs.component';

describe('LogsComponent', () => {
  let component: LogsComponent;
  let fixture: ComponentFixture<LogsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogsComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(LogsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create and enforce cross-field validation', () => {
    expect(component).toBeTruthy();
    component.logForm.patchValue({ action: 'LOGIN_FAILED', ip: '10.0.0.1', username: '' });
    expect(component.logForm.hasError('usernameRequired')).toBe(true);
    component.logForm.patchValue({ username: 'admin' });
    expect(component.logForm.valid).toBe(true);
  });

  it('shows the newest log entries first', () => {
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    http.expectOne((r) => r.url.endsWith('/logs')).flush([
      { id: 1, timestamp: '2026-10-24T10:00:00Z', action: 'REQUEST', ip: '1.1.1.1', url: '/a' },
      { id: 3, timestamp: '2026-12-01T09:00:00Z', action: 'REQUEST', ip: '3.3.3.3', url: '/c' },
      { id: 2, timestamp: '2026-11-15T08:00:00Z', action: 'REQUEST', ip: '2.2.2.2', url: '/b' },
    ]);

    expect(component.filteredLogs().map((l) => l.id)).toEqual([3, 2, 1]);
    component.sort.set('oldest');
    expect(component.filteredLogs().map((l) => l.id)).toEqual([1, 2, 3]);
  });
});
