import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-form-component',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, HttpClientModule],
  templateUrl: './form-component.html',
  styleUrls: ['./form-component.css'],
})
export class FormComponent {
  form: FormGroup;
  captchaChecked:boolean=false;

  constructor(private formBuilder: FormBuilder, private http: HttpClient) {
    this.buildForm();
  }

  private buildForm() {
    this.form = this.formBuilder.group({
      nombreCompleto: new FormControl('', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(100),
      ]),
      cedula: new FormControl('', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$'),
      ]),
      fechaNacimiento: new FormControl('', [Validators.required]),
      correo: new FormControl('', [
        Validators.required,
        Validators.email,
      ]),
      pais: new FormControl('', [Validators.required]),
      sexo: new FormControl('', [Validators.required]),
      biografia: new FormControl('', [
        Validators.required,
        Validators.minLength(100),
        Validators.maxLength(1000),
      ]),
      terminos: new FormControl(false, [Validators.requiredTrue]),
    });
  }

  verifyCaptcha(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    this.captchaChecked= checkbox.checked;
  }

  save(event: Event) {
    event.preventDefault();

    if (this.form.valid && this.captchaChecked) {
      const formData = {
        ...this.form.value,
        captcha:this.captchaChecked ? 'ok' : 'no'
      };
      
      this.http.post('http://localhost/angular_form_b/saveForm.php', formData)
        .subscribe({
          next: (res) => {
            console.log(' Datos enviados:', res);
            alert('Datos guardados correctamente en la base de datos');
            this.form.reset();
          },
          error: (err) => {
            console.error('Error al enviar los datos:', err);
            alert('Error al enviar los datos.');
          }
        });
    } else {
      alert('Por favor complete todos los campos requeridos.');
    }
  }

  get nombreCompleto() { return this.form.get('nombreCompleto'); }
  get cedula() { return this.form.get('cedula'); }
  get fechaNacimiento() { return this.form.get('fechaNacimiento'); }
  get correo() { return this.form.get('correo'); }
  get pais() { return this.form.get('pais'); }
  get sexo() { return this.form.get('sexo'); }
  get biografia() { return this.form.get('biografia'); }
  get terminos() { return this.form.get('terminos'); }
}
