import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { InputFieldComponent } from '../../../../shared/components/form/input/input-field';
import { SelectComponent, Option } from '../../../../shared/components/form/select/select';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { CampusActions, selectSelectedCampus, selectCampusLoading, selectCampusError } from '../../../../store';
import { COUNTRY_NAMES, getCitiesForCountry } from '../../../../shared/data/countries-cities.data';

@Component({
  selector: 'app-campus-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, InputFieldComponent, SelectComponent, ButtonComponent],
  templateUrl: './campus-form.html',
})
export class CampusFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  campusForm: FormGroup;
  isEditMode = false;
  campusId?: number;
  loading$ = this.store.select(selectCampusLoading);
  error$ = this.store.select(selectCampusError);

  countryNames = COUNTRY_NAMES;
  countryOptions: Option[] = this.countryNames.map(c => ({ value: c, label: c }));

  cities: string[] = [];
  cityOptions: Option[] = [];

  constructor() {
    this.campusForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(255)]],
      timezone: ['', [Validators.required, Validators.maxLength(100)]],
      location: this.fb.group({
        country: ['', [Validators.required]],
        city: ['', [Validators.required]],
        longitude: ['', [Validators.required, lngValidator()]],
        latitude: ['', [Validators.required, latValidator()]]
      })
    });
  }


  ngOnInit() {
    this.campusId = this.route.snapshot.params['id'];
    this.isEditMode = !!this.campusId;

    if (this.isEditMode && this.campusId) {
      this.store.dispatch(CampusActions.loadCampus({ id: +this.campusId }));
      this.store.select(selectSelectedCampus).subscribe(campus => {
        if (campus) {
          // 1. Populate city list and enable city control if a country exists
          if (campus.location?.country) {
            this.cities = getCitiesForCountry(campus.location.country);
            this.cityOptions = this.cities.map(c => ({ value: c, label: c }));
            this.campusForm.get('location.city')?.enable();
          }

          // 2. Patch the form values AFTER options are ready
          this.campusForm.patchValue(campus);
        }
      });
    }

    // Also disable the city field initially if no country is selected
    if (!this.campusForm.get('location.country')?.value) {
      this.campusForm.get('location.city')?.disable();
    }
  }

  onCountryChangeFromSelect(country: string) {
    this.cities = getCitiesForCountry(country);
    this.cityOptions = this.cities.map(c => ({ value: c, label: c }));
    const cityControl = this.campusForm.get('location.city');
    cityControl?.setValue('');
    if (country) {
      cityControl?.enable();
    } else {
      cityControl?.disable();
    }
  }

  onCountryChange(event: Event) {
    const country = (event.target as HTMLSelectElement).value;
    this.cities = getCitiesForCountry(country);
    this.campusForm.get('location.city')?.setValue('');
  }


  onSubmit() {
    if (this.campusForm.valid) {
      if (this.isEditMode && this.campusId) {
        this.store.dispatch(CampusActions.updateCampus({ 
          id: +this.campusId, 
          campus: this.campusForm.value 
        }));
      } else {
        this.store.dispatch(CampusActions.createCampus({ 
          campus: this.campusForm.value 
        }));
      }
    } else {
      this.campusForm.markAllAsTouched();
    }
  }
}

function lngValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = parseFloat(control.value);
    if (control.value === '' || control.value === null) return null;
    if (isNaN(val) || val < -180 || val > 180) return { invalidLng: true };
    return null;
  };
}

function latValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = parseFloat(control.value);
    if (control.value === '' || control.value === null) return null;
    if (isNaN(val) || val < -90 || val > 90) return { invalidLat: true };
    return null;
  };
}

