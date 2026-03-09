
import { Component } from '@angular/core';
import { LabelComponent } from '../../label/label';
import { InputFieldComponent } from '../../input/input-field';
import { PhoneInputComponent } from '../../group-input/phone-input/phone-input';
import { ComponentCardComponent } from '../../../common/component-card/component-card';

@Component({
  selector: 'app-input-group',
  imports: [
    LabelComponent,
    InputFieldComponent,
    PhoneInputComponent,
    ComponentCardComponent
],
  templateUrl: './input-group.html',
  styles: ``
})
export class InputGroupComponent {

  countries = [
    { code: 'US', label: '+1' },
    { code: 'GB', label: '+44' },
    { code: 'CA', label: '+1' },
    { code: 'AU', label: '+61' },
  ];

  handlePhoneChange(phoneNumber: string) {
    // Phone change logic
  }
}
