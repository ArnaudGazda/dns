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


@Component({
  selector: 'app-search',
  imports: [CommonModule, AnswerItemComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit {
  // Class attributes
  answer_list: AnswerItem[] = [];

  // Constructor
  constructor(private resolver: DnsService, private path: ActivatedRoute, private router: Router) {
    // Nothing to do
  }

  // On initialization
  ngOnInit() {
    const hostname = this.path.snapshot.queryParamMap.get("hostname");

    if (hostname !== null) {
      this.resolve(hostname);
    }
  }

  // Search for hostname
  search(event: Event): void {
    // Remove answers
    this.answer_list = [];

    // Get hostname or URL
    const input_value: string = (event.target as HTMLInputElement).value.toLowerCase();

    // Get hostname and save it
    const hostname: string = (input_value.indexOf("/") == -1) ?
      input_value : get_hostname_from_url(input_value);

    this.router.navigate([], { relativeTo: this.path, queryParams: { hostname: hostname }});

    // Resolve
    this.resolve(hostname);
  }

  // Resolve hostname
  resolve(hostname: string): void {
    this.resolver.resolve(hostname, "IPv4").subscribe((response: DnsResponse) => {
      this.answer_list = response.Answer;
    });
  }
}
