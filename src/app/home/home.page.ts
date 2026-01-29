import { Component } from '@angular/core';
import { CuestionarioService } from './../servicios/cuestionario.service';
import { IPregunta } from './../interfaces/interfaces';
import { IonicModule, AlertController } from '@ionic/angular';



@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,

})
export class HomePage {
  galderak: IPregunta[] = [];
  //Importar servicio
  constructor(
    private cuestionarioService: CuestionarioService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.cuestionarioService.obtenerGalderak().subscribe(data => {
      this.galderak = data;
    });
  }

  //Crear método para gestionar el onclick de RESPONDER
  //Recibirá un IPregunta y llamará al servicio para realizar las operaciones necesarias.

   async erantzunGaldera(galdera: IPregunta, erantzuna: string) {
    const correcto = erantzuna?.trim().toLowerCase() === galdera.respuesta.toLowerCase();
    galdera.acierto = correcto;
    if (!correcto) {
      galdera.intentos--;
      galdera.respuestasIncorrectas.push(erantzuna);
    }
    const alert = await this.alertCtrl.create({
      header: 'Erantzuna',
      message: correcto ? 'Zuzen!' : 'Okerra!',
      buttons: ['Ados']
    });
    await alert.present();
  }
  //Crear método para gestionar el onclick de Guardar
  //No recibe parámetros y llamará al servicio para realizar las operaciones necesarias.
  gordeGalderak() {
  this.cuestionarioService.galderak = this.galderak; // opcional, si galderak se modifican en el array
  this.cuestionarioService.guardarGalderak();
  
}



}
