import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { API_BASE_URL } from '../core/api.config';
import { IAlert } from '../models/alert.model';
import { AlertService } from './alert.service';

describe('AlertService', () => {
  let service: AlertService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AlertService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('loads alerts into signal state', () => {
    const mockAlerts: IAlert[] = [
      {
        id: 1,
        attackType: 'Brute Force',
        severity: 'high',
        status: 'open',
        ip: '45.12.8.9',
        timestamp: '2026-10-24T10:00:00Z',
        description: 'SSH brute force',
        notes: [],
      },
    ];

    service.loadAlerts();
    expect(service.loading()).toBe(true);

    const req = httpMock.expectOne(`${API_BASE_URL}/alerts`);
    expect(req.request.method).toBe('GET');
    req.flush(mockAlerts);

    expect(service.loading()).toBe(false);
    expect(service.alerts().length).toBe(1);
    expect(service.error()).toBeNull();
  });

  it('creates an alert and appends it to signals', () => {
    const created: IAlert = {
      id: 2,
      attackType: 'SQL Injection',
      severity: 'critical',
      status: 'open',
      ip: '10.0.0.5',
      timestamp: '2026-10-24T11:00:00Z',
      description: 'UNION SELECT attempt',
      notes: [],
    };

    service
      .createAlert({
        attackType: 'SQL Injection',
        severity: 'critical',
        ip: '10.0.0.5',
        description: 'UNION SELECT attempt',
      })
      .subscribe((res) => expect(res.id).toBe(2));

    const req = httpMock.expectOne(`${API_BASE_URL}/alerts`);
    expect(req.request.method).toBe('POST');
    req.flush(created);

    expect(service.alerts().some((a) => a.id === 2)).toBe(true);
  });

  it('sets error signal when loadAlerts fails', () => {
    service.loadAlerts();
    const req = httpMock.expectOne(`${API_BASE_URL}/alerts`);
    req.flush({ error: 'Server error' }, { status: 500, statusText: 'Server Error' });

    expect(service.loading()).toBe(false);
    expect(service.error()).toBe('Server error');
  });
});
