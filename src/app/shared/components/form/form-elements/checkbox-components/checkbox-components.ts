
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ComponentCardComponent } from '../../../common/component-card/component-card';
import { CheckboxComponent } from '../../input/checkbox';


@Component({
  selector: 'app-checkbox-components',
  imports: [ComponentCardComponent, CheckboxComponent],
  templateUrl: './checkbox-components.html',
  styles: ``
})
export class CheckboxComponentsComponent {

  isChecked = false;
  isCheckedTwo = true;
  isCheckedDisabled = false;
}
