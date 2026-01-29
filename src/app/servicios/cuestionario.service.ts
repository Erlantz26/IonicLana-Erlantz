import { HttpClient } from '@angular/common/http';
import { AlertController } from '@ionic/angular';
import { IPregunta } from './../interfaces/interfaces';
import { Observable, of, from } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { GestionStorageService } from './gestion-storage.service';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CuestionarioService {
  // Array para almacenar todas las preguntas del json. Recordad inicializar el array para evitar problemas
  public galderak: IPregunta[] = [];  //Añadir los componentes y servicios que se necesitan
  constructor(
    private http: HttpClient,
    private storageZerbitzua: GestionStorageService,
    private alertCtrl: AlertController

) {
    //Cargar los datos
    this.kargatuGalderak();
  }

  // Método que devolverá un array de IPregunta, es decir, todas las preguntas del cuestionario en un array


  // Recupera las preguntas de Storage. Si no hay ninguna almacenada, las lee del fichero
  // Controlar la asincronía.


  // Lee los datos de un fichero y los almacena en un array

  private kargatuGalderak(): Observable<IPregunta[]> {
  return from(this.storageZerbitzua.getObject('galderak')).pipe(
    map(stored => stored ?? []), // si stored es null, devuelve []
    tap((stored: IPregunta[]) => {
      if (stored.length > 0) {
        this.galderak = stored;
      } else {
        this.http.get<IPregunta[]>('assets/datos/datos.json').subscribe((data) => {
          this.galderak = data.map(p => ({
            ...p,
            acierto: false,
            intentos: 3,
            respuestasIncorrectas: [],
            usuarioRespuesta: ''
          }));
          this.storageZerbitzua.setObject('galderak', this.galderak);
        });
      }
    })
  );
}

  // Abre una alerta con el enunciado de la pregunta y comprueba la respuesta
  // 1- En función de si es correcta o no, actualiza el estado de acierto.
  // 2- Si no se acierta:
  // 2.1- Restará el valor de los intentos
  // 2.2- Guardará el valor añadido en el array respuestasIncorrectas

  public async erantzunGaldera(galdera: IPregunta, erantzuna: string) {
  const zuzena = galdera.respuesta.toLowerCase() === erantzuna.toLowerCase();

  if (zuzena) {
    galdera.acierto = true;
  } else {
    galdera.acierto = false;
    galdera.intentos = (galdera.intentos ?? 3) - 1;
    galdera.respuestasIncorrectas.push(erantzuna);
  }

  const alert = await this.alertCtrl.create({
    header: 'Erantzuna',
    message: zuzena 
      ? 'Ondo erantzun duzu!' 
      : `Ez duzu asmatu. Geratzen diren saiakerak: ${galdera.intentos}`,
    buttons: ['Ados']
  });

  await alert.present();

  await this.storageZerbitzua.setObject('galderak', this.galderak);
}

  // Almacenar el array de preguntas en Storage
   
  public obtenerGalderak(): Observable<IPregunta[]> {
    if (this.galderak.length > 0) {
      return of(this.galderak);
    } else {
      return this.kargatuGalderak();
    }
  }

  public guardarGalderak() {
  this.storageZerbitzua.setObject('galderak', this.galderak);
}
}


