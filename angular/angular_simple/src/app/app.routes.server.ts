import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Client,
  },
  {
    path: 'second',
    renderMode: RenderMode.Prerender,
  },
  // {
  //   path: 'simple-page',
  //   renderMode: RenderMode.Server,    //for server render 
  //   renderMode: RenderMode.Prerender, //for static page 
  //   renderMode: RenderMode.Client,    //for client render
  // },
  // {
  //   path: 'login',
  //   renderMode: RenderMode.,
  // }
];

