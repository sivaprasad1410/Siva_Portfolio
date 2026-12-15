import { Component, signal, computed, inject } from "@angular/core";
import { RouterLink, ActivatedRoute } from "@angular/router";
import { cases, layers, replay } from "./replay";
@Component({
  imports: [RouterLink],
  templateUrl: "engine.html",
  styleUrl: "engine.css",
})
export class Engine {
  cases = cases;
  layers = layers;
  scenario = signal(0);
  frames = computed(() => replay(this.scenario()));
  pos = signal(0);
  frame = computed(() => this.frames()[this.pos()]);
  running = signal(false);
  selected = signal<number | null>(null);
  active = computed(() => this.selected() ?? this.frame().layer);
  timer = 0;
  private params = inject(ActivatedRoute).queryParamMap.subscribe((q) => {
    const i = Number(q.get("scenario"));
    this.choose(Number.isInteger(i) && i >= 0 && i < cases.length ? i : 0);
  });
  money(n: number) {
    return "₹" + n.toLocaleString("en-IN");
  }
  choose(i: number) {
    this.seek(0);
    this.scenario.set(i);
  }
  pause() {
    clearInterval(this.timer);
    this.running.set(false);
  }
  seek(i: number) {
    this.pause();
    this.selected.set(null);
    this.pos.set(i);
  }
  inspect(i: number) {
    this.pause();
    this.selected.set(i);
  }
  toggle() {
    if (this.running()) {
      this.pause();
      return;
    }
    this.selected.set(null);
    if (this.pos() === this.frames().length - 1) this.pos.set(0);
    this.running.set(true);
    this.timer = window.setInterval(() => {
      this.pos.update((i) => i + 1);
      if (this.pos() === this.frames().length - 1) this.pause();
    }, 2600);
  }
  ngOnDestroy() {
    this.params.unsubscribe();
    this.pause();
  }
}
