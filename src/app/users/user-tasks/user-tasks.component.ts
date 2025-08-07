import { Component, computed, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { UsersService } from '../users.service';
import { ActivatedRoute, ActivatedRouteSnapshot, ResolveFn, RouterLink, RouterOutlet, RouterState, RouterStateSnapshot } from '@angular/router';

@Component({
  selector: 'app-user-tasks',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './user-tasks.component.html',
  styleUrl: './user-tasks.component.css',
})
export class UserTasksComponent  { // implements OnInit{
  userId = input.required<string>();
  message = input.required<string>();
  // private destroyRef = inject(DestroyRef);
  // private userService = inject(UsersService);
  private activatedRouter = inject(ActivatedRoute);
  
  // username = ''
  userName = input.required<string>()

  // userName = computed(() => this.userService.users.find(u => u.id === this.userId())?.name);

  // ngOnInit(): void {
  //   this.activatedRouter.data.subscribe({
  //     next: data => 
  //       console.log(data),
  //   })
  // }

  // ngOnInit(): void {
  //   console.log(this.message());
  //  const subscription = this.activatedRouter.paramMap.subscribe({
  //   next: paramMap => {
  //     this.username = this.userService.users.find((u) => u.id === paramMap.get('userId'))?.name || '';
  //   }
  //  });

  //  this.destroyRef.onDestroy(() => subscription.unsubscribe())
  // }
}

export const resolveUserName: ResolveFn<string> = (activatedRoute: ActivatedRouteSnapshot, routerState: RouterStateSnapshot) => {
  const usersService = inject(UsersService);
  const userName = usersService.users.find((u) => u.id === activatedRoute.paramMap.get('userId'))?.name || '';

  return userName;
}

export const resolveTitle: ResolveFn<string> = (activatedRoute: ActivatedRouteSnapshot, routerState: RouterStateSnapshot) => {
  return resolveUserName(activatedRoute, routerState) + '\'s Tasks'
}