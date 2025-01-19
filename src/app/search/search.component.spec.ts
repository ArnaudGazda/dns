import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { SearchComponent, testing_export } from './search.component';
const { get_hostname_from_url } = testing_export;


describe('SearchComponent', () => {
  let component: SearchComponent;
  let fixture: ComponentFixture<SearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(SearchComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Nom de domaine ou URL');
  });

  it('should resolve hostnames', () => {
    // Entire URL
    const entire_url = 'https://stackoverflow.com/questions/tagged/c%2b%2b'
    expect(get_hostname_from_url(entire_url)).toBe('stackoverflow.com');

    // Basic hostname
    const hostname = 'angular.dev';
    expect(get_hostname_from_url(hostname)).toBe('angular.dev');

    // Partial URL
    const partial_url = 'www.google.com/maps';
    expect(get_hostname_from_url(partial_url)).toBe('www.google.com');
  });
});
