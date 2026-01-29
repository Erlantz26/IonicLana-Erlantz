import { Component, OnInit, Input } from '@angular/core';
import { IonicModule } from "@ionic/angular";

@Component({
  selector: 'app-goiburukoa',
  templateUrl: './goiburukoa.component.html',
  styleUrls: ['./goiburukoa.component.scss'],
  imports: [IonicModule],
})
export class GoiburukoaComponent  implements OnInit {

  @Input() title: string = '';

  constructor() { }

  ngOnInit() {}

}
