import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnswerItemComponent } from './answer-item.component';


describe('AnswerItemComponent', () => {
  let component: AnswerItemComponent;
  let fixture: ComponentFixture<AnswerItemComponent>;

  // Useful const values
  const danger_ipv4 = { name: 'malware.testcategory.com', type: 1, TTL: 60, data: '0.0.0.0' };
  const danger_ipv6 = { name: 'malware.testcategory.com', type: 28, TTL: 60, data: '::' };

  const safe_ipv4 = { name: 'www.google.com', type: 1, TTL: 42, data: '216.58.214.164' };
  const safe_ipv6 = { name: 'www.google.com', type: 28, TTL: 115, data: '2a00:1450:4007:80d::2004' };

  // Style
  const danger_background = 'mistyrose';
  const danger_text_color = 'chocolate';
  const danger_icon = './images/danger.svg';
  const danger_icon_alt = 'Danger icon';

  const safe_background = 'mintcream';
  const safe_text_color = 'darkslategrey';
  const safe_icon = './images/found.svg';
  const safe_icon_alt = 'Info icon';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnswerItemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnswerItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should detect danger', () => {
    // Detect danger IPv4
    component.item = danger_ipv4;
    expect(component.danger()).toBeTrue();

    component.item = safe_ipv4;
    expect(component.danger()).toBeFalse();

    // Detect danger IPv6
    component.item = danger_ipv6;
    expect(component.danger()).toBeTrue();

    component.item = safe_ipv6;
    expect(component.danger()).toBeFalse();
  });

  it('should have the right style', () => {
    // Danger
    component.item = danger_ipv4;
    expect(component.style().background).toBe(danger_background);
    expect(component.font_color().color).toBe(danger_text_color);
    expect(component.icon()).toBe(danger_icon);
    expect(component.image_alt()).toBe(danger_icon_alt);

    // Safe
    component.item = safe_ipv4;
    expect(component.style().background).toBe(safe_background);
    expect(component.font_color().color).toBe(safe_text_color);
    expect(component.icon()).toBe(safe_icon);
    expect(component.image_alt()).toBe(safe_icon_alt);
  });
});
