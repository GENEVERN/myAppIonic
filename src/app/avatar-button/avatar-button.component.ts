import { Component } from '@angular/core';
import { IonCard, IonCardContent, IonButton, IonCardHeader, IonAvatar } from "@ionic/angular/standalone";

@Component({
  selector: 'app-avatar-button',
  templateUrl: './avatar-button.component.html',
  styleUrls: ['./avatar-button.component.scss'],
  imports: [IonAvatar, IonCardHeader, IonButton, IonCardContent, IonCard],
})
export class AvatarButtonComponent {
  onButtonClick() {
    alert('¡Has hecho clic en el botón!');
  }
}

