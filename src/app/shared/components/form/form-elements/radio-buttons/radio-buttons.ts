import { Component } from '@angular/core';
import { ComponentCardComponent } from '../../../common/component-card/component-card';
import { RadioComponent } from '../../input/radio';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-radio-buttons',
  imports: [
    ComponentCardComponent,
    RadioComponent,
    FormsModule
  ],
  templateUrl: './radio-buttons.html',
  styles: ``
})
export class RadioButtonsComponent {

  selectedValue: string = 'option2';

  handleRadioChange(value: string) {
    // Value change logic
    this.selectedValue = value;
  }
}
