import { Component, input } from '@angular/core';




@Component({
  selector: 'gif-list-item',
  imports: [],
  templateUrl: './gif-list-item.html',
})
export default class GifListItem {
  //SE CREA UN INPUT PARA LLEVARME LAS IMAGENES A OTRO ARCHIVO PADRE
  imageUrl = input.required<string>();

}
