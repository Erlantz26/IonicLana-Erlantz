import { Component } from '@angular/core';
import { CuestionarioService } from './../servicios/cuestionario.service';
import { IPregunta } from './../interfaces/interfaces';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  galderak: IPregunta[] = [];

  constructor(private cuestionarioService: CuestionarioService) {}

  ngOnInit() {
    this.cuestionarioService.obtenerGalderak().subscribe(data => {
      this.galderak = data;
    });
  }

  async erantzunGaldera(galdera: IPregunta) {
    await this.cuestionarioService.erantzunGaldera(galdera);
  }

  gordeGalderak() {
    this.cuestionarioService.galderak = this.galderak;
    this.cuestionarioService.guardarGalderak();
  }
}
