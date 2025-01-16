import { Observable } from 'rxjs';

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { DnsResponse } from '../datamodels';


@Injectable({
  providedIn: 'root'
})
export class DnsService {
  // Constructor
  constructor(private http_client: HttpClient) { }

  // Perform HTTPS request
  resolve(hostname: string, ip: "IPv4" | "IPv6") : Observable<DnsResponse> {
    // Create headers
    const headers = new HttpHeaders({ "Accept": "application/dns-json" });

    // Create URL
    const hostname_encoded = encodeURI(hostname);
    const ip_encoded = encodeURI(ip == "IPv4" ? "A" : "AAAA");

    const url = `https://security.cloudflare-dns.com/dns-query?name=${hostname_encoded}&type=${ip_encoded}`;

    // Perform request
    return this.http_client.get<DnsResponse>(url, { headers: headers, responseType: "json" });
  }
}
