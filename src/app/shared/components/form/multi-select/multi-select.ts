import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, OnInit, forwardRef, HostListener, ElementRef, inject, ChangeDetectorRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface Option {
  value: string;
  text: string;
}

@Component({
  selector: 'app-multi-select',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './multi-select.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MultiSelectComponent),
      multi: true
    }
  ]
})
export class MultiSelectComponent implements OnInit, ControlValueAccessor {
  private elementRef = inject(ElementRef);
  private cdr = inject(ChangeDetectorRef);

  @Input() label: string = '';
  private _options: Option[] = [];
  @Input() set options(value: Option[]) {
    this._options = value || [];
    this.cdr.markForCheck();
  }
  get options(): Option[] {
    return this._options;
  }

  @Input() disabled: boolean = false;
  @Input() set defaultSelected(value: string[]) {
    this.selectedOptions = value || [];
    this.cdr.markForCheck();
  }
  @Input() placeholder: string = 'Select options';
  @Input() error: boolean = false;
  @Input() errorMessage: string = '';
  @Output() selectionChange = new EventEmitter<string[]>();

  selectedOptions: string[] = [];
  isOpen = false;

  onChange: any = () => {};
  onTouched: any = () => {};

  ngOnInit() {}

  @HostListener('document:click', ['$event'])
  onClick(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      if (this.isOpen) {
        this.isOpen = false;
        this.onTouched();
      }
    }
  }

  toggleDropdown() {
    if (!this.disabled) {
      this.isOpen = !this.isOpen;
      if (!this.isOpen) {
        this.onTouched();
      }
    }
  }

  handleSelect(optionValue: string) {
    if (this.disabled) return;

    if (this.selectedOptions.includes(optionValue)) {
      this.selectedOptions = this.selectedOptions.filter(v => v !== optionValue);
    } else {
      this.selectedOptions = [...this.selectedOptions, optionValue];
    }
    this.onChange(this.selectedOptions);
    this.selectionChange.emit(this.selectedOptions);
  }

  removeOption(value: string) {
    if (this.disabled) return;
    this.selectedOptions = this.selectedOptions.filter(opt => opt !== value);
    this.onChange(this.selectedOptions);
    this.selectionChange.emit(this.selectedOptions);
  }

  get selectedValuesText(): string[] {
    return this.selectedOptions
      .map(value => this.options.find(option => option.value == value)?.text || '')
      .filter(Boolean);
  }

  // ControlValueAccessor methods
  writeValue(value: any): void {
    if (Array.isArray(value)) {
      this.selectedOptions = value;
    } else {
      this.selectedOptions = [];
    }
    this.cdr.markForCheck();
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
