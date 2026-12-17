import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'igx-dropdown-grouping-items';

  items: any[] = [
    { field: "European Union", code: "EU", header: true },
    { field: "Germany", code: "DE" },
    { field: "Bulgaria", code: "BG", selected: true },
    { field: "France", code: "FR", disabled: true },
    { field: "North America", code: "NA", header: true },
    { field: "Canada", code: "CA" },
    { field: "United States", code: "US" },
    { field: "Mexico", code: "MX" }
  ];
}
