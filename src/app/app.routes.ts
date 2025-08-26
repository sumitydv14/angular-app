import { Routes } from '@angular/router';
import { TodoComponent } from './components/todo/todo.component';
import { BlogComponent } from './pages/blog/blog.component';
import { UsersComponent } from './pages/users/users.component';

export const routes: Routes = [
    {
        path: '',
        pathMatch:'full',
        component: TodoComponent,
    },
    {
        path: 'blog',
        component: BlogComponent
    },
    {
        path: 'users',
        component: UsersComponent
    },
];
