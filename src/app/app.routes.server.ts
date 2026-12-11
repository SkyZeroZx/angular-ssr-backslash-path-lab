import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'admin/report', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Server },
];
