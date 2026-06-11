import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '@enviroments/environment';
import type { GiphyResponse } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';

@Injectable({providedIn: 'root'})
export class GifService {
  private http = inject(HttpClient);

  trendingGifs = signal<Gif[]>([])
  trendingGifsLoading = signal(true)

  constructor(){
    this.loadTrendingGifs();
    console.log('Servicio Creado');

  }

  //ESTE loadTrendingGifs() ES UNA FUNCIÓN PARA REALIZAR UNA PETICIÓN http
  loadTrendingGifs() {
    /*
      EL environment.apiUrl ES UNA VARIABLE CREADA EN EL ARCHIVO
      enviroments.ts QUE NOS DA LA PRIMERA PARTE DE LA URL DE LA API
      QUE SIEMPRE VA A SER LA MISMA Y LUEGO PONEMOS EL RESTO DE LO QUE
      QUERAMOS COGER DE LA API
    */
    this.http.get<GiphyResponse>(`${ environment.apiUrl }/gifs/trending`,{

      /*
        ESTOS params SON LOS QUE TE PIDE LA API EN LA APLICACIÓN DE
        "postman" QUE ES DE DONDE HEMOS COGIDO LOS DATOS DE LA API
        ES COMO SI FUARAN LOS PARAMETROS QUE TIENE DICHA API
      */
      params: {
        api_key: environment.apiKey,
        limit: 20,
      }
      //ES IMPORTANTE EL .suscribe A LA HORA DE HACER PETICIONES A LAS APIS
    }).subscribe( (resp) =>{

      /*
        NOS CREAMOS UNA CONSTANTE Y LE DAMOS EL VALOR DEL MAPEO QUE HEMOS
        REALIZADO ANTERIORMENTE PARA QUE NOS MUESTRE COMO RESPUESTA(resp)
        LOS DATOS(data) DEL ARRAY DE items ANTERIORMENTE CREADO, PARA QUE
        AHORA SOLO NOS MUESTRE LOS DATOS QUE QUEREMOS(id,title,url)
      */
      const gifs = GifMapper.mapGiphiItemsToGifArray(resp.data)
      this.trendingGifs.set(gifs)
      this.trendingGifsLoading.set(false)
      console.log({ gifs });


    } )


  }


}
