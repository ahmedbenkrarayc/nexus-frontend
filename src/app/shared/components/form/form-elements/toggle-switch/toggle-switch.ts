import { Component } from '@angular/core';
import { SwitchComponent } from '../../input/switch';
import { ComponentCardComponent } from '../../../common/component-card/component-card';

@Component({
  selector: 'app-toggle-switch',
  imports: [
    SwitchComponent,
    ComponentCardComponent,
  ],
  templateUrl: './toggle-switch.html',
  styles: ``
})
export class ToggleSwitchComponent {

  onToggleChange(checked: boolean) {
    // Toggle change logic
  }
}
