import { Gif } from '../interfaces/gif.interface';
import { GiphyItem, GiphyResponse } from '../interfaces/giphy.interfaces';



/*
  CREAMOS UN MAPEOS DE NUESTRA API PARA COGER EXACTAMENTE LOS DATOS QUE
  QUEREMOS, Y CONVERTIMOS LOS CAMPOS(id, title, url) EN ITEMS, PARA LUEGO
  CREAR UN ARRAY DE ITEMS Y RECORRERLOS CON UN map.(this.mapGiphyItemToGif)
  QUE ES COMO SI HICIESEMOS UN forEach DE LOS items Y DEVOLVEMOS ESE RESULTADO
*/
export class GifMapper {

  static mapGiphyItemToGif( item: GiphyItem ): Gif {

    return{
      id: item.id,
      title: item.title,
      url: item.images.original.url
    }
  }

  static mapGiphiItemsToGifArray( items: GiphyItem[] ): Gif[] {
    return items.map(this.mapGiphyItemToGif)
  }
}
