import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/app-routing.module';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, arrowBack, download, trash, cloud, grid, list } from 'ionicons/icons';
import { provideHttpClient } from '@angular/common/http';

// registra solo ciò che ti serve:
addIcons({
  add,
  arrowBack,
  trash,
  download,
  cloud,
  list,
  grid
});
bootstrapApplication(AppComponent, {
  providers: [
    provideIonicAngular(),
    provideRouter(routes),
    provideHttpClient() // 👈 QUESTO RISOLVE
  ],
}).catch(err => console.error(err));
