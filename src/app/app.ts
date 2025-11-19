import {Component} from '@angular/core';
import { Search } from './search/search';

@Component({
  selector: 'app-root',
  imports: [Search],
    template: `
    <main>
      <header class="brand-name">
        <img width="50px" height="50px" class="brand-logo" src="/assets/search.svg" alt="logo" aria-hidden="true" />
      </header>
      <section class="content">
        <app-search></app-search>
      </section>
    </main>
  `,
  styleUrls: ['./app.css'],
})
export class App {
  title = 'default';
}
