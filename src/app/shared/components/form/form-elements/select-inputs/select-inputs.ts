
import { Component } from '@angular/core';
import { MultiSelectComponent } from '../../multi-select/multi-select';
import { ComponentCardComponent } from '../../../common/component-card/component-card';
import { SelectComponent } from '../../select/select';
import { LabelComponent } from '../../label/label';

interface MultiOption {
  value: string;
  text: string;
  selected: boolean;
}
interface MultiOption {
  value: string;
  text: string;
  selected: boolean;
}

@Component({
  selector: 'app-select-inputs',
  imports: [
    MultiSelectComponent,
    ComponentCardComponent,
    SelectComponent,
    LabelComponent
],
  templateUrl: './select-inputs.html',
  styles: ``
})
export class SelectInputsComponent {

  options = [
    { value: 'marketing', label: 'Marketing' },
    { value: 'template', label: 'Template' },
    { value: 'development', label: 'Development' },
  ];
  selectedValue = '';
  selectedValues: string[] = ['1', '3'];

  multiOptions: MultiOption[] = [
    { value: '1', text: 'Option 1', selected: false },
    { value: '2', text: 'Option 2', selected: false },
    { value: '3', text: 'Option 3', selected: false },
    { value: '4', text: 'Option 4', selected: false },
    { value: '5', text: 'Option 5', selected: false },
  ];

  handleSelectChange(value: string) {
    this.selectedValue = value;
  }

  handleMultiSelectChange(values: string[]) {
    this.selectedValues = values;
  }
}
