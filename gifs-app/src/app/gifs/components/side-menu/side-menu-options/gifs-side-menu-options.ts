import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";

/*
  CREAMOS UNA interface QUE ES LA QUE DETERMINA NUESTRAS REGLAS PARA EL MENU.
  LUEGO CREAMOS EL menuOptions: QUE ES UN ARRAY DE OBJETOS CON LAS REGLAS DE
  LA INTERFACE MenuOptions QUE HEMOS CREADO ANTERIORMENTEY LE DAMOS CADA UNA
  DE LAS PROPIEDADES DE ESA INTERFAZ
*/


interface MenuOption{
  label:string
  sublabel:string
  route:string
  icon:string
}

@Component({
  selector: 'gifs-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './gifs-side-menu-options.html',

})
export default class GifsSideMenuOptions {

  menuOptions: MenuOption[] = [
    {
      icon:'fa-solid fa-chart-line',
      label:'Trending',
      sublabel:'Gifs Populares',
      route: '/dashboard/trending',
    },

    {
      icon:'fa-solid fa-magnifying-glass',
      label:'Buscador',
      sublabel:'Buscar gifs',
      route: '/dashboard/search',
    },
  ]
}
