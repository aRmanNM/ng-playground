import { Routes } from '@angular/router';
import { SSRComponent } from './ssr/ssr.component';
import { InitComponent } from './app.component';

export const routes: Routes = [
    {
        path: 'ngrxstore',
        loadComponent: () =>
            import('./ngrx-store/counter.component').then((c) => c.CounterComponent),
    },
    {
        path: 'observable-data-service',
        loadComponent: () =>
            import('./observable-data-service/ods.component').then((c) => c.ODSComponent),
    },
    {
        path: 'ssr',
        component: SSRComponent,
    },
    {
        path: 'pipe',
        loadComponent: () =>
            import('./pipe/pipe.component').then((c) => c.PipeComponent),
    },
    {
        path: 'validator',
        loadComponent: () =>
            import('./async-validator/validator.component').then((c) => c.ValidatorComponent),
    },
    {
        path: 'sse',
        loadComponent: () =>
            import('./server-sent-events/sse.component').then((c) => c.SSEComponent),
    },
    {
        path: 'protected',
        loadChildren: () =>
            import('./route-guard/protected.routes').then((r) => r.routes),
    },
    {
        path: 'signal-store',
        loadComponent: () =>
            import('./signal-store/signal-store.component').then((c) => c.SignalStoreComponent),
    },
    {
        path: '**',
        component: InitComponent
    }
];


