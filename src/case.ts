import { Component, inject, signal } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { Lab } from "./lab";
import { projects } from "./data";
@Component({
  standalone: true,
  imports: [RouterLink, Lab],
  template: ` <section class="case">
      <a routerLink="/" fragment="projects">← Portfolio</a>
      <small>{{ p.status }} / Case study</small>
      <h1>{{ p.name }}</h1>
      <p>{{ p.pitch }}</p>
      <strong>{{ p.tags }}</strong>
      @if (p.slug === "safebank") {
        <p class="actions">
          <a class="primary" routerLink="/demo">Try demo →</a
          ><a class="cta" routerLink="/engine">Replay a transfer →</a
          ><a class="cta" href="/SafeBank-Case.pdf" download>Download PDF</a>
        </p>
      }
      <div class="grid">
        <article>
          <h3>What I built</h3>
          {{ p.done }}
        </article>
        <article>
          <h3>What I would test next</h3>
          {{ p.next }}
        </article>
      </div>
      <h2>Project X-Ray<span>.</span></h2>
      <p>Architecture simulation · Includes proposed components</p>
      <button class="cta" (click)="open = !open" [attr.aria-expanded]="open">
        {{ open ? "Collapse layers" : "Explore Architecture" }}
      </button>
      @if (open) {
        <article class="layers">
          <button class="primary" (click)="play()">{{ p.action }} →</button>
          @for (step of p.steps; track step[0]; let i = $index) {
            <button
              class="step"
              [class.active]="i === at()"
              [style.animation-delay.ms]="i * 55"
              (click)="select(i)"
            >
              <b>{{ i + 1 }} / {{ step[0] }}</b
              >{{ step[1] }}
            </button>
          }
          <p aria-live="polite">{{ p.steps[at()][1] }}</p>
        </article>
      }
      <div class="grid">
        <article>
          <h3>Proposed data model</h3>
          {{ p.schema }}
          <h3>
            {{ p.slug === "safebank" ? "Transfer endpoints" : "Proposed API" }}
          </h3>
          {{ p.api }}
        </article>
        <article>
          <h3>Design decisions</h3>
          {{ p.decision }}
          <h3>Security & test plan</h3>
          {{ p.test }}
        </article>
      </div>
      <div class="grid gallery">
        <a href="/bank.jpg" target="_blank" rel="noopener"
          ><img loading="lazy" src="/bank.jpg" alt="SafeBank landing page" /></a
        ><a href="/account.jpg" target="_blank" rel="noopener"
          ><img
            loading="lazy"
            src="/account.jpg"
            alt="Account application form"
        /></a>
      </div>
    </section>
    <bank-lab />`,
})
export class CasePage {
  p = projects.find((x) => x.slug === injectRoute()) ?? projects[0];
  at = signal(0);
  open = false;
  timer = 0;
  select(i: number) {
    clearInterval(this.timer);
    this.at.set(i);
  }
  play() {
    this.select(0);
    this.timer = window.setInterval(() => {
      this.at.update((i) => i + 1);
      if (this.at() === this.p.steps.length - 1) clearInterval(this.timer);
    }, 1200);
  }
  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
function injectRoute() {
  return inject(ActivatedRoute).snapshot.data["slug"];
}
