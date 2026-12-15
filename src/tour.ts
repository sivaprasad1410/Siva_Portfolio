import {
  Component,
  ViewChild,
  ElementRef,
  signal,
  HostListener,
} from "@angular/core";
import { RouterLink } from "@angular/router";
@Component({
  selector: "profile-tour",
  imports: [RouterLink],
  templateUrl: "tour.html",
})
export class Tour {
  @ViewChild("player") player!: ElementRef<HTMLDialogElement>;
  chapters = ["Profile", "Skills", "SafeBank", "Education", "Contact"];
  starts = [0, 10, 20, 40, 50];
  active = signal(false);
  time = signal(0);
  playing = signal(false);
  short = false;
  timer = 0;
  get stage() {
    return Math.min(3, Math.floor((this.time() - 10) / 2.5));
  }
  get length() {
    return this.short ? 15 : 60;
  }
  get chapter() {
    return this.short
      ? 2
      : this.starts.filter((t) => this.time() >= t).length - 1;
  }
  get shot() {
    const t = this.time() - (this.short ? 0 : 20);
    return t < 3 ? 0 : t < 6 ? 1 : t < 10 ? 2 : t < 13 ? 3 : 4;
  }
  script = [
    ["Send ₹2,500", "A customer confirms a payment.", "₹10,000", "Ready"],
    [
      "Check the request",
      "Spring Boot looks up the key before posting.",
      "₹10,000",
      "New request",
    ],
    [
      "Post once",
      "The ledger records a debit and a matching credit.",
      "₹7,500",
      "Completed",
    ],
    [
      "Same key, second click",
      "The service finds the completed transfer.",
      "₹7,500",
      "Retry",
    ],
    [
      "Two clicks. One debit.",
      "SafeBank returns the first receipt. The balance stays at ₹7,500.",
      "₹7,500",
      "Reused",
    ],
  ];
  open(short = false) {
    this.pause();
    this.active.set(true);
    this.short = short;
    this.time.set(0);
    this.player.nativeElement.showModal();
    this.toggle();
  }
  pause() {
    window.clearInterval(this.timer);
    this.playing.set(false);
  }
  toggle() {
    if (this.playing()) return this.pause();
    if (this.time() >= this.length) this.time.set(0);
    this.playing.set(true);
    let start = performance.now() - this.time() * 1000;
    this.timer = window.setInterval(() => {
      this.time.set(
        Math.min(this.length, Math.floor((performance.now() - start) / 1000)),
      );
      if (this.time() >= this.length) this.pause();
    }, 150);
  }
  jump(t: number) {
    const play = this.playing();
    this.pause();
    this.time.set(t);
    if (play && t < this.length) this.toggle();
  }
  @HostListener("document:visibilitychange") visibility() {
    if (document.hidden) this.pause();
  }
  ngOnDestroy() {
    this.pause();
  }
}
