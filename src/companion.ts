import { Component, Input } from "@angular/core";
@Component({ selector: "siva-avatar", templateUrl: "companion.html" })
export class Companion {
  @Input() thinking = false;
}
