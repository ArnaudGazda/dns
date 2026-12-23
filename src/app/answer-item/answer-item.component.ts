import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnswerItem } from '../datamodels';


@Component({
  selector: 'app-answer-item',
  imports: [CommonModule],
  templateUrl: './answer-item.component.html',
  styleUrl: './answer-item.component.css'
})
export class AnswerItemComponent {
  // Attributes
  hostname = "";
  ip_address = "";

  // Constructor
  constructor() {
    // Nothing to do
  }

  @Input({ required: true })
  set item(value: AnswerItem) {
    this.hostname = value.name;
    this.ip_address = value.data;
  }

  // Check is unsafe
  danger(): boolean {
    return this.ip_address === "0.0.0.0" || this.ip_address === "::";
  }

  // Style
  style(): { background: string } {
    // Danger color
    if (this.danger()) {
      return {"background": "mistyrose"};
    }

    // Normal color
    return {"background": "mintcream"};
  }

  font_color(): { color: string } {
    // Danger color
    if (this.danger()) {
      return {"color": "chocolate"};
    }

    // Normal color
    return {"color": "darkslategrey"};
  }

  // Icon source
  icon(): string {
    // Danger icon
    if (this.danger()) {
      return "./images/danger.svg";
    }

    return "./images/found.svg";
  }

  // Image "alt"
  image_alt(): string {
    // Danger alt
    if (this.danger()) {
      return "Danger icon";
    }

    return "Info icon";
  }
}
