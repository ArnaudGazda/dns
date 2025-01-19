import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { DnsService } from './dns.service';
import { DnsResponse } from '../datamodels';


describe('DnsService', () => {
  let service: DnsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(DnsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should resolve hostnames (IPv4)', (done: DoneFn) => {
    const http_client = TestBed.inject(HttpTestingController);

    service.resolve("www.google.com", "IPv4").subscribe((response: DnsResponse) => {
      const answers = response.Answer;

      // Only one item expected for google
      expect(answers.length).toBe(1);

      // Get IP address (IPv4)
      const ip_address = answers[0].data;
      expect (ip_address).toMatch(/^[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+$/);

      ip_address.split('.').forEach((number_str: string) => {
        const number = Number(number_str);

        expect(number).toBeGreaterThanOrEqual(0);
        expect(number).toBeLessThanOrEqual(255);
      });

      done();
    });

    const test_request = http_client.expectOne(
      'https://security.cloudflare-dns.com/dns-query?name=www.google.com&type=A'
    );

    // Check request
    expect(test_request.cancelled).toBeFalsy();
    expect(test_request.request.method).toBe('GET');
    expect(test_request.request.headers.get('Accept')).toBe('application/dns-json');

    // Return response
    test_request.flush(
      // Response returned by Cloudflare DNS for Google on January 18th, 2025
      // > command used to get response:
      //   $> curl -H 'Accept: application/dns-json' 'https://security.cloudflare-dns.com/dns-query?name=www.google.com&type=A'
      {
        "Status": 0, "TC": false, "RD": true, "RA": true, "AD": false, "CD": false,
        "Question":[{"name": "www.google.com", "type": 1}],
        "Answer":[{"name": "www.google.com", "type": 1, "TTL": 87, "data": "142.250.179.100"}]
      }
    );
  });

  it('should resolve hostnames (IPv6)', (done: DoneFn) => {
    const http_client = TestBed.inject(HttpTestingController);

    service.resolve("www.google.com", "IPv6").subscribe((response: DnsResponse) => {
      const answers = response.Answer;

      // Only one item expected for google
      expect(answers.length).toBe(1);

      // Get IP address (IPv6)
      const ip_address = answers[0].data;
      expect (ip_address).toMatch(/^[0-9a-z]{0,4}(:[0-9a-z]{0,4}){2,7}$/);

      done();
    });

    const test_request = http_client.expectOne(
      'https://security.cloudflare-dns.com/dns-query?name=www.google.com&type=AAAA'
    );

    // Check request
    expect(test_request.cancelled).toBeFalsy();
    expect(test_request.request.method).toBe('GET');
    expect(test_request.request.headers.get('Accept')).toBe('application/dns-json');

    // Return response
    test_request.flush(
      // Response returned by Cloudflare DNS for Google on January 18th, 2025
      // > command used to get response:
      //   $> curl -H 'Accept: application/dns-json' 'https://security.cloudflare-dns.com/dns-query?name=www.google.com&type=AAAA'
      {
        "Status": 0, "TC": false, "RD": true, "RA": true, "AD": false, "CD": false,
        "Question":[{"name": "www.google.com","type": 28}],
        "Answer":[{"name": "www.google.com", "type": 28, "TTL": 87, "data": "2a00:1450:4007:806::2004"}]
      }
    );
  });


  afterEach(() => {
    // Verify that none of the tests make any extra HTTP requests
    TestBed.inject(HttpTestingController).verify();
  });
});
