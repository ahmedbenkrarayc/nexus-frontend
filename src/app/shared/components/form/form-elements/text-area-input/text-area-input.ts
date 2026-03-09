import { Component } from '@angular/core';
import { TextAreaComponent } from '../../input/text-area';

import { LabelComponent } from '../../label/label';
import { ComponentCardComponent } from '../../../common/component-card/component-card';

@Component({
  selector: 'app-text-area-input',
  imports: [
    TextAreaComponent,
    LabelComponent,
    ComponentCardComponent
],
  templateUrl: './text-area-input.html',
  styles: ``
})
export class TextAreaInputComponent {

  message = '';
  messageTwo = '';
}
