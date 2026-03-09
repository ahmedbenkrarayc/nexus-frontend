
import { Component } from '@angular/core';
import { ComponentCardComponent } from '../../../common/component-card/component-card';
import { LabelComponent } from '../../label/label';
import { FileInputComponent } from '../../input/file-input';

@Component({
  selector: 'app-file-input-example',
  imports: [
    ComponentCardComponent,
    LabelComponent,
    FileInputComponent
],
  template: `
   <app-component-card title="File Input">
    <div>
      <app-label>Upload file</app-label>
      <app-file-input (change)="handleFileChange($event)" className="custom-class"></app-file-input>
    </div>
  </app-component-card>
  `,
})
export class FileInputExampleComponent {
  selectedFile: File | null = null;

  handleFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      this.selectedFile = file;
    }
  }
}
