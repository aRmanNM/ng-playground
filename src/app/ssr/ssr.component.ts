import { Component, OnInit } from '@angular/core';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-ssr',
  template: `
  <p>this is an alternate route on main application module</p>
  `,
  styles: []
})

export class SSRComponent implements OnInit {
  constructor() { }

  ngOnInit() { }
}
