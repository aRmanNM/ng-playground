import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ReportService } from './providers/report.service';
import { ReportItem } from './interfaces/report-item';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  providers: [ReportService],
  selector: 'app-sse',
  template: `
  <p>sample: get report items as each iteration is calculated and received from backend</p>

@if(!isWorking) {
  <button id="start" (click)="getReports()">Start</button>
}

@if(isWorking) {
  <button id="stop" (click)="stop()">Stop</button>
}

@if(report.length > 0) {
  <table id="table">
  <tr>
    <th>Id</th>
    <th>From</th>
    <th>To</th>
    <th>AverageScore</th>
    <th>SuccessPercentage</th>
  </tr>
  @for (reportItem of report; track reportItem.id) {
    <tr>
      <td>{{ reportItem.id }}</td>
      <td>{{ reportItem.from }}</td>
      <td>{{ reportItem.to }}</td>
      <td>{{ reportItem.averageScore }}</td>
      <td>{{ reportItem.successPercentage }}</td>
  </tr>
  }
</table>
}
  `,
  styles: [
    `
      table {
        margin: 10px;
        border: 1px solid black;
        text-align: center;
        margin-left: auto;
        margin-right: auto;
      }
    `,
  ],
})

export class SSEComponent implements OnInit {
  report: ReportItem[] = [];
  isWorking: boolean = false;

  constructor(
    private reportService: ReportService,
    private changeDetection: ChangeDetectorRef
  ) { }

  ngOnDestroy(): void {
    this.stop();
  }

  ngOnInit() {
    this.reportService.report$.subscribe((res: ReportItem | string) => {
      if (res == 'closed') {
        console.log(res);
        this.stop();
        this.changeDetection.detectChanges();
      } else {
        this.report.push(res as ReportItem);
        this.changeDetection.detectChanges();
      }
    }); // TODO: handle errors
  }

  getReports() {
    this.report = [];
    this.reportService.getReport();
    this.isWorking = true;
    this.changeDetection.detectChanges();
  }

  stop() {
    this.reportService.close();
    this.isWorking = false;
    this.changeDetection.detectChanges();
  }
}