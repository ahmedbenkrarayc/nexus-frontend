import {
  Component, forwardRef, ElementRef, ViewChild,
  AfterViewInit, Input, ChangeDetectionStrategy, ChangeDetectorRef
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rich-text-editor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rich-text-editor.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RichTextEditorComponent),
      multi: true,
    },
  ],
})
export class RichTextEditorComponent implements ControlValueAccessor, AfterViewInit {
  @Input() placeholder = 'Start typing...';
  @ViewChild('editorBody') editorBody!: ElementRef<HTMLDivElement>;

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  showPlaceholder = true;

  readonly toolbarGroups = [
    {
      label: 'Format',
      actions: [
        { cmd: 'bold',          icon: 'B',          title: 'Bold',          style: 'font-weight:700' },
        { cmd: 'italic',        icon: 'I',          title: 'Italic',        style: 'font-style:italic' },
        { cmd: 'underline',     icon: 'U',          title: 'Underline',     style: 'text-decoration:underline' },
        { cmd: 'strikeThrough', icon: 'S',          title: 'Strikethrough', style: 'text-decoration:line-through' },
      ],
    },
    {
      label: 'Block',
      actions: [
        { cmd: 'insertUnorderedList', icon: '≡', title: 'Bullet List',   style: '' },
        { cmd: 'insertOrderedList',   icon: '1.', title: 'Ordered List', style: '' },
      ],
    },
    {
      label: 'Align',
      actions: [
        { cmd: 'justifyLeft',   icon: '⬅', title: 'Align Left',    style: '' },
        { cmd: 'justifyCenter', icon: '↔',  title: 'Align Center',  style: '' },
        { cmd: 'justifyRight',  icon: '➡', title: 'Align Right',   style: '' },
      ],
    },
  ];

  constructor(private cdr: ChangeDetectorRef) {}

  ngAfterViewInit(): void {
    // Set initial content if any was written before view init
  }

  exec(cmd: string) {
    document.execCommand(cmd, false);
    this.editorBody.nativeElement.focus();
    this.emitChange();
  }

  onInput() {
    this.emitChange();
    this.updatePlaceholder();
  }

  onFocus() {
    this.onTouched();
    this.updatePlaceholder();
  }

  onBlur() {
    this.updatePlaceholder();
  }

  private emitChange() {
    const html = this.editorBody.nativeElement.innerHTML;
    // If only placeholder-like content, return empty
    this.onChange(html === '<br>' ? '' : html);
  }

  private updatePlaceholder() {
    const content = this.editorBody?.nativeElement?.innerText?.trim();
    this.showPlaceholder = !content || content === '';
    this.cdr.markForCheck();
  }

  // ControlValueAccessor
  writeValue(value: string | null): void {
    if (this.editorBody) {
      this.editorBody.nativeElement.innerHTML = value ?? '';
      this.updatePlaceholder();
    }
  }

  registerOnChange(fn: (val: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    if (this.editorBody) {
      this.editorBody.nativeElement.contentEditable = isDisabled ? 'false' : 'true';
    }
  }
}
