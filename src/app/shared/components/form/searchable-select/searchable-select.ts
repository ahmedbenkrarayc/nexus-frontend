import { Component, Input, Output, EventEmitter, forwardRef, ElementRef, HostListener, ViewChild, signal, computed, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, FormsModule } from '@angular/forms';

export interface SearchOption {
  value: any;
  label: string;
}

@Component({
  selector: 'app-searchable-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './searchable-select.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SearchableSelectComponent),
      multi: true
    }
  ]
})
export class SearchableSelectComponent implements ControlValueAccessor {
  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;
  
  private _options: SearchOption[] = [];
  @Input() set options(value: SearchOption[]) {
    this._options = value || [];
    this.cdr.markForCheck();
  }
  get options(): SearchOption[] {
    return this._options;
  }

  @Input() placeholder: string = 'Select an option...';
  @Input() disabled: boolean = false;
  @Input() error: boolean = false;
  @Input() errorMessage: string = '';
  @Input() loading: boolean = false;

  @Output() valueChange = new EventEmitter<any>();
  @Output() searchChange = new EventEmitter<string>();

  isOpen = false;
  searchQuery = '';
  value: any = null;

  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};

  get filteredOptions(): SearchOption[] {
    if (!this.searchQuery) return this.options;
    const lowerQuery = this.searchQuery.toLowerCase();
    return this.options.filter(opt => opt.label.toLowerCase().includes(lowerQuery));
  }

  get selectedLabel(): string {
    if (this.value === null || this.value === undefined) return '';
    const selected = this.options.find(opt => opt.value == this.value); // Use loose equality just in case of string/number mismatch
    return selected ? selected.label : '';
  }

  constructor(
    private elementRef: ElementRef,
    private cdr: ChangeDetectorRef
  ) {}

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.closeDropdown();
    }
  }

  toggleDropdown() {
    if (this.disabled) return;
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      if (this.searchQuery !== '') {
        this.searchQuery = '';
        this.onSearchInputChange();
      }
      setTimeout(() => this.searchInput.nativeElement.focus(), 0);
    }
  }

  onSearchInputChange() {
    this.searchChange.emit(this.searchQuery);
  }

  closeDropdown() {
    if (this.isOpen) {
      this.isOpen = false;
      this.onTouched();
    }
  }

  selectOption(option: SearchOption, event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    this.value = option.value;
    this.onChange(this.value);
    this.valueChange.emit(this.value);
    this.closeDropdown();
  }

  writeValue(value: any): void {
    this.value = value;
    this.cdr.markForCheck();
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
