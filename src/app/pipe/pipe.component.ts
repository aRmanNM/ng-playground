import { Component, OnInit } from '@angular/core';
import { PersianDatePipe } from "./persian-date.pipe";
import { DatePipe } from '@angular/common';

@Component({
    standalone: true,
    imports: [PersianDatePipe, DatePipe],
    selector: 'app-pipe',
    template: `
<p>{{ currentDateTime }}</p>
<p>{{ currentDateTime | date }}</p>
<p>{{ currentDateTime | date:'hh:mm:ss' }}</p>
<p>{{ currentDateTime | date:'hh:mm:ss':'UTC' }}</p>
<p>{{ currentDateTime | persianDate }}</p>
<p>{{ currentDateTime | persianDate:false }}</p>
    `
})

export class PipeComponent implements OnInit {
    currentDateTime?: Date;
    interval: any;

    constructor() {
    }

    ngOnDestroy(): void {
        clearInterval(this.interval);
    }

    ngOnInit() {
        this.refresh();
        this.interval = setInterval(() => {
            this.refresh();
        }, 1000);
    }

    refresh() {
        this.currentDateTime = new Date();
    }
}