import { Routes } from '@angular/router';
import { Level } from './features/level/level';
import { InitGame } from './features/init-game/init-game';
import { Theme } from '@/app/features/theme/theme';
import {
  ADMIN_LEVEL_URL,
  ADMIN_QUESTION_URL,
  ADMIN_THEME_URL,
  ADMIN_URL,
  END_GAME_URL,
  HOME_URL,
  LEVEL_URL,
  LOGIN_URL,
  QUESTION_PARAMS_URL,
  RECAP_URL,
  SERVER_ERROR_URL,
  THEME_PARAMS_URL,
} from './shared/routes/routes';
import { StartGame } from './features/start-game/start-game';
import { ErrorPage } from './core/pages/error-page/error-page';
import { Recap } from '@/app/features/recap/recap';
import { EndGame } from '@/app/features/end-game/end-game';
import { ErrorServerPage } from './core/pages/error-server-page/error-server-page';
import { Login } from './features/login/login';
import { AdminLayout } from './features/admin/admin-layout';
import { AdminLevel } from './features/admin/level/admin-level';
import { AdminTheme } from './features/admin/theme/admin-theme';
import { AdminQuestion } from './features/admin/question/admin-question';
import { authGuard } from './core/services/auth/auth.guard';

export const routes: Routes = [
  {
    path: HOME_URL,
    component: InitGame
  },
  {
    path: LEVEL_URL,
    component: Level
  },
  {
    path: THEME_PARAMS_URL,
    component: Theme
  },
  {
    path: QUESTION_PARAMS_URL,
    component: StartGame
  },
  {
    path: END_GAME_URL,
    component: EndGame
  },
  {
    path: RECAP_URL,
    component: Recap
  },
  {
    path: SERVER_ERROR_URL,
    component: ErrorServerPage
  },
  {
    path: LOGIN_URL,
    component: Login
  },
  {
    path: ADMIN_URL,
    component: AdminLayout,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: ADMIN_LEVEL_URL, pathMatch: 'full' },
      { path: ADMIN_LEVEL_URL, component: AdminLevel },
      { path: ADMIN_THEME_URL, component: AdminTheme },
      { path: ADMIN_QUESTION_URL, component: AdminQuestion },
    ],
  },
  {
    path: '**',
    component: ErrorPage
  },
];
