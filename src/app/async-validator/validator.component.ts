import { Component, OnInit } from '@angular/core';
import { AsyncValidatorFn, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ValidatorService } from './providers/validator.service';
import { firstValueFrom, of } from 'rxjs';
import { JsonPipe } from '@angular/common';

@Component({
    standalone: true,
    imports: [JsonPipe, ReactiveFormsModule],
    providers: [ValidatorService],
    selector: 'app-validator',
    template: `
    <form [formGroup]="form">
    <label>
        name: <input formControlName="name" />
    </label>

    <div style="color: red;">
        @if(form.get('name')?.errors?.['isRequired'])     {
            <p>این فیلد اجباری است</p>
        }
        @if(form.get('name')?.errors?.['minLength']) {
            <p>حداقل طول رشته {{ form.get('name')?.errors?.["minLength"] }} است</p>
        }
        @if(form.get('name')?.errors?.['maxLength']) {
            <p>حداکثر طول رشته {{ form.get('name')?.errors?.["maxLength"] }} است</p>
        }
        @if(form.get('name')?.errors?.['exists']) {
            <p>این نام قابل انتخاب نیست</p>
        }
        @if(form.get('name')?.errors?.['invalid']) {
            <p>فرمت اشتباه است - تنها ازحروف استفاده کنید</p>
        }
    </div>

    <div>{{ form.get('name')?.errors | json }}</div>
    </form>

    <br>

    <p>reserved names: "arman", "ehsan", "saeed", "ali"</p>
    `
})

export class ValidatorComponent implements OnInit {
    form = new FormGroup({
        name: new FormControl('', {
            asyncValidators: [this.nameValidator()],
            updateOn: 'change',
        })
    });

    constructor(private validatorService: ValidatorService) { }

    ngOnInit() { }

    nameValidator(): AsyncValidatorFn {
        return async (control) => {
            let errs: any = {};

            if (!control.value)
                errs.isRequired = "true";

            if (control.value.length < 3)
                errs.minLength = 3;

            if (control.value.length > 7)
                errs.maxLength = 7;

            if (control.value.length >= 3) {
                let exists = await firstValueFrom(this.validatorService.checkNameExists(control.value));
                if (exists == true)
                    errs.exists = "true";
            }

            const regex = new RegExp("^[A-Za-z]+$");
            if (control.value.length > 0 && !regex.test(control.value))
                errs.invalid = "true";

            control.setErrors(errs);

            return control.errors;
        };
    }
}