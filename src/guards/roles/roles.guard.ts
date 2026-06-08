import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { ROLES_KEY } from './roles.decorators';
import { Role } from './roles.enums';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {} //decroator m jo metadata hai us value ko fetch krta hai ye
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {

    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(
      ROLES_KEY, [
        context.getHandler(), //method level
        context.getClass() //class level
      ] //meta data nikal ke requiedRoles m store krwarhy hain, now guard knows k konkon sy role required hain
    );

    if(!requiredRoles) {
      return true;
    }// this route dont need any role, so allow access

    const request = context.switchToHttp().getRequest<{ headers: Record<string, string>}>(); //request m sy headers ka data nikal ke store krlya
    const userRole = request.headers['x-user-role'] as Role; //header m sy x-user-role ka data nikal ke store krlya

    return requiredRoles.includes(userRole); //check krraha k requiredRoles m userRole hai ya nahi, agar hai to access dega warna nahi dega
  }
}
