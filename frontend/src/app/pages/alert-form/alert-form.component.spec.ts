import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AlertFormComponent } from './alert-form.component';

describe('AlertFormComponent', () => {
  let component: AlertFormComponent;
  let fixture: ComponentFixture<AlertFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertFormComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AlertFormComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create and validate ipAddress', () => {
    expect(component).toBeTruthy();
    component.alertForm.controls.ip.setValue('999.1.1.1');
    expect(component.alertForm.controls.ip.hasError('ipAddress')).toBe(true);
    component.alertForm.controls.ip.setValue('192.168.1.50');
    expect(component.alertForm.controls.ip.valid).toBe(true);
  });
});
