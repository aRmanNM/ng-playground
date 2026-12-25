import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <div id="header-bar">
      <a routerLink="/ngrxstore"><button>ngrx-store</button></a>
      <a routerLink="/observable-data-service"><button>observable-data-service</button></a>
      <a routerLink="/ssr"><button>ssr</button></a>
      <a routerLink="/sse"><button>server-side events</button></a>
      <a routerLink="/protected"><button>route-guard + authentication</button></a>
      <a routerLink="/pipe"><button>pipe</button></a>
      <a routerLink="/validator"><button>validator</button></a>
      <a routerLink="/signal-store"><button>signal-store</button></a>
    </div>

    <hr>

    <div id="content">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [],
})
export class App {
  protected readonly title = signal('playground');
}
