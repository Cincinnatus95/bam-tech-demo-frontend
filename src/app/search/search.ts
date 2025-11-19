import { Component } from '@angular/core';

@Component({
  selector: 'app-search',
  imports: [],
   template: `
    <section>
      <form>
        <input type="text" placeholder="Filter by name" />
        <button class="primary" type="button">Search</button>
      </form>
    </section>
  `,
  styleUrls: ['./search.css']
})
export class Search {

}
