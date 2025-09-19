import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  email: string = '';
  dob: string = '';
  city: string = '';
  hobby: string = '';
  gender: string = '';

  constructor(private navCtrl: NavController) {}

  register() {
    this.navCtrl.navigateForward('/display', {
      queryParams: {
        email: this.email,
        dob: this.dob,
        city: this.city,
        hobby: this.hobby,
        gender: this.gender
      }
    });
  }
}
