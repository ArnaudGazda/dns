import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';

import { DnsService } from '../requests/dns.service';
import { DnsResponse, AnswerItem } from '../datamodels';
import { AnswerItemComponent } from '../answer-item/answer-item.component';


// Extract a hostname from a URL
function get_hostname_from_url(url_string: string): string {
  // Normalize
  if (!url_string.startsWith("https://") && !url_string.startsWith("http://")) {
    url_string = "https://" + url_string;
  }

  // Parse URL
  try {
    const url = new URL(url_string);
    return url.host;
  }

  // On error
  catch {
    console.warn("Invalid URL - could not extract hostname");
    return "";
  }
}


// Main component
@Component({
  selector: 'app-search',
  imports: [CommonModule, AnswerItemComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit {
  // Class attributes
  answer_list: AnswerItem[] = [];

  // Information
  hostname = "";
  ip_type: "IPv4" | "IPv6" = "IPv4";

  // Constructor
  constructor(private resolver: DnsService, private path: ActivatedRoute, private router: Router) {
    // Nothing to do
  }

  // On initialization
  ngOnInit() {
    const hostname = this.path.snapshot.queryParamMap.get("hostname");
    const type = this.path.snapshot.queryParamMap.get("type");

    // Update IP type
    if (type !== null && ["IPv4", "IPv6"].indexOf(type) !== -1) {
      this.ip_type = type as "IPv4" | "IPv6";
    }


    // Update hostname
    if (hostname !== null) {
      this.hostname = hostname;
      this.resolve();
    }
  }

  // Search for hostname
  search(event: Event): void {
    // Remove answers
    this.answer_list = [];

    // Get hostname or URL
    const input_value: string = (event.target as HTMLInputElement).value.toLowerCase();

    // Get hostname and save it
    this.hostname = (input_value.indexOf("/") == -1) ?
      input_value : get_hostname_from_url(input_value);

    this.add_queries({ hostname: this.hostname });

    // Resolve
    this.resolve();
  }

  // Toggle IP type
  toggle_type(): void {
    // Toggle IP address type
    if (this.ip_type === "IPv4") {
      this.ip_type = "IPv6";
    }

    else {
      this.ip_type = "IPv4";
    }

    // Add query & resolve
    this.add_queries({ type: this.ip_type });
    this.resolve();
  }

  // Resolve hostname
  resolve(): void {
    this.resolver.resolve(this.hostname, this.ip_type).subscribe((response: DnsResponse) => {
      this.answer_list = response.Answer;
    });
  }

  // Add queries to URL
  add_queries(queries: Record<string, string>): void {
    this.router.navigate([], { relativeTo: this.path, queryParams: queries, queryParamsHandling: 'merge'});
  }
}


/**
 * Export object for testing only.
 * A function is defined in this file - this function should be tested but is
 * not designed to be used outside this module
 * Using startegy proposed by: https://stackoverflow.com/questions/54116070/how-can-i-unit-test-non-exported-functions
 */

export const testing_export = { get_hostname_from_url };
