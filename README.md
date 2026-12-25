## My Angular Playground

here i test angular codes and keep them for future purposes :)

quick nav:

- [ngrx-store](playground/src/app/ngrx-store/)
- [observable-data-service](playground/src/app/observable-data-service/)
- [server-sent-events](playground/src/app/server-sent-events/)
- [route-guard](playground/src/app/route-guard/)
- [pipe](playground/src/app/pipe/)
- [validator](playground/src/app/async-validator/)
- [authentication](playground/src/app/route-guard/)
- [signal-store](playground/src/app/signal-store/)

doc links:

- https://blog.angular-university.io/how-to-build-angular2-apps-using-rxjs-observable-data-services-pitfalls-to-avoid
- https://richbray.medium.com/a-beginners-guide-to-ngrx-store-bc2184d6d7f0
- https://malcoded.com/posts/server-rendering-pitfalls
- https://angular.io/guide/universal
- https://medium.com/@andrewkoliaka/implementing-server-sent-events-in-angular-a5e40617cb78
- https://medium.com/@ignatovich.dm/async-validators-in-angular-why-they-matter-best-practices-and-example-implementation-fdee42005674
- https://angular.dev/update-guide?v=14.0-20.0&l=3

todo:

- [x] ngrx-store
- [x] route guard
- [x] observable data service
- [x] ssr with angular universal
- [x] server-sent events
- [x] custom pipe
- [x] async validator
- [ ] push notification
- [ ] pwa
- [ ] websocket
- [ ] theming using ui library
- [ ] dark/light mode
- [ ] localization
- [ ] maps
- [x] authentication
- [x] signal store
- [x] migrate to v20
    - [x] upgrade core packages (using angular documentation)
    - [x] rewrite modules as standalone components
    - [x] setup ssr and configure routes
    - [x] use new signal feature (removed zone.js support)
    - [x] update dockerfile


how to run:

```bash
npx ng serve
```