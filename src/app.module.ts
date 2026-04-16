import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicamentosModule } from './categoria/categoria.module';
import { Medicamentos } from './categoria/entity/categoria.entity';

@Module({
   imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root', 
      password: 'root', 
      database: 'db_farmacia',
      entities: [Medicamentos],
      synchronize: true,
      logging:true
      }),
      MedicamentosModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
