import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IgxButtonDirective, IgxDividerComponent, IgxToggleActionDirective } from '@infragistics/igniteui-angular/directives';
import { IgxDropDownComponent, IgxDropDownItemComponent, IgxDropDownItemNavigationDirective } from '@infragistics/igniteui-angular/drop-down';
import { IgxIconComponent } from '@infragistics/igniteui-angular/icon';
import { IgxPrefixDirective, IgxSuffixDirective } from '@infragistics/igniteui-angular/input-group';

interface CountryItem {
  field: string;
  code: string;
  header?: boolean;
  selected?: boolean;
  disabled?: boolean;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IgxButtonDirective,
    IgxToggleActionDirective,
    IgxDropDownComponent,
    IgxDropDownItemComponent,
    IgxDropDownItemNavigationDirective,
    IgxIconComponent,
    IgxPrefixDirective,
    IgxSuffixDirective,
    IgxDividerComponent,
  ],
})
export class Home {
  protected readonly items = signal<CountryItem[]>([
    { field: 'European Union', code: 'EU', header: true },
    { field: 'Germany', code: 'DE' },
    { field: 'Bulgaria', code: 'BG', selected: true },
    { field: 'France', code: 'FR', disabled: true },
    { field: 'North America', code: 'NA', header: true },
    { field: 'Canada', code: 'CA' },
    { field: 'United States', code: 'US' },
    { field: 'Mexico', code: 'MX' },
  ]);
}
