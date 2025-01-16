/**
 * Define structures used by this application.
 * This file define the structure returned by the DNS over HTTPs (i.e., security.cloudflare-dns.com).
 */

// Structure returned by the DNS over HTTPs
// The result is documented on cloudflare:
// https://developers.cloudflare.com/1.1.1.1/encryption/dns-over-https/make-api-requests/dns-json/

// Question type
export interface QuestionItem {
  // Hostname
  name: string,

  // Type (IPv4, IPv6)
  // https://en.wikipedia.org/wiki/List_of_DNS_record_types
  type: number
}


// Answer type
export interface AnswerItem {
  // Hostname
  name: string,

  // Type (IPv4, IPv6)
  // https://en.wikipedia.org/wiki/List_of_DNS_record_types
  type: number,

  // TTL (time-to-live) - answer expire in 'TTL' seconds
  TTL: number,

  // IP data
  data: string
}


// DNS response
export interface DnsResponse {
  // Response code
  Status: number,

  // Is truncated bit set
  TC: boolean,

  // Is recursive desired bit set (always true)
  RD: boolean,

  // Is recursion available bit set (always true)
  RA: boolean,

  // Is the answer verifies with DNSSEC
  AD: boolean,

  // Is the client ask to disable DNSSEC
  CD: boolean,

  // Request sent by client
  Question: QuestionItem[],

  // Response data
  Answer: AnswerItem[]
}
