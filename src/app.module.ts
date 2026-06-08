import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserController } from './user/user.controller';
import { ProductService } from './product/product.service';
import { ProductController } from './product/product.controller';
import { EmployeeModule } from './employee/employee.module';
import { StudentController } from './student/student.controller';
import { StudentService } from './student/student.service';
import { StudentModule } from './student/student.module';
import { CustomerService } from './customer/customer.service';
import { CustomerController } from './customer/customer.controller';
import { CustomerModule } from './customer/customer.module';
import { MynameController } from './myname/myname.controller';
import { UserRolesController } from './user-roles/user-roles.controller';
import { AmnaController } from './amna/amna.controller';
import { AmnaService } from './amna/amna.service';

@Module({
  imports: [EmployeeModule, StudentModule, CustomerModule],
  controllers: [AppController, UserController, ProductController, StudentController, CustomerController, MynameController, UserRolesController, AmnaController],
  providers: [AppService, ProductService, StudentService, CustomerService, AmnaService],
})
export class AppModule {}
