
import { Component } from '@angular/core';
import { LabelComponent } from '../../label/label';
import { InputFieldComponent } from '../../input/input-field';
import { SelectComponent } from '../../select/select';
import { DatePickerComponent } from '../../date-picker/date-picker';
import { ComponentCardComponent } from '../../../common/component-card/component-card';
import { TimePickerComponent } from '../../time-picker/time-picker';

@Component({
  selector: 'app-default-inputs',
  imports: [
    ComponentCardComponent,
    LabelComponent,
    InputFieldComponent,
    SelectComponent,
    DatePickerComponent,
    TimePickerComponent
],
  templateUrl: './default-inputs.html',
  styles: ``
})
export class DefaultInputsComponent {

  showPassword = false;
  options = [
    { value: 'marketing', label: 'Marketing' },
    { value: 'template', label: 'Template' },
    { value: 'development', label: 'Development' },
  ];
  selectedOption = '';
  dateValue: any;
  timeValue = '';
  cardNumber = '';

  onSelectChange(value: string) {
    this.selectedOption = value;
    // Select logic
  }

  onDateChange(event: any) {
    this.dateValue = event;
    // Date logic
  }

  onTimeChange() {
    // Time logic
  }

  handleTimePicker(time: string) {
    this.timeValue = time;
  }
}
