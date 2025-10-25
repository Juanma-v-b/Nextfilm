import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent{
  registerForm: FormGroup;

  onSubmit(){
    console.log("funciona");

  }

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  // async onSubmit() {
  //   if (this.registerForm.invalid) return;

  //   const { email, password } = this.registerForm.value;

  //   try {
  //     // await this.supabase.signUp(email, password);
  //     alert('Registro exitoso. Revisa tu correo si es necesario verificarlo.');
  //   } catch (error: any) {
  //     alert('Error al registrar: ' + error.message);
  //   }
  // }

//   async getUser() {
//   const { data, error } = await this.supabase.auth.getUser();
//   if (error) throw error;
//   return data.user;
// }


//   async ngOnInit() {
//   const session = await this.supabase.getSession();
//   console.log('Sesión actual:', session);

// const { data, error } = await this.supabase.auth.getUser(); // ✅ correcto
//   console.log('Usuario actual:', user);
// }

}
