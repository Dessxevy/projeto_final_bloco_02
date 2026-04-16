import { TypeOrmModule } from "@nestjs/typeorm";
import { MedicamentosController } from "./controller/categoria.controller";
import { Medicamentos } from "./entity/categoria.entity";
import { MedicamentosService } from "./service/categoria.service";
import { Module } from "@nestjs/common";

@Module({
    imports: [TypeOrmModule.forFeature([Medicamentos]),],
    providers: [MedicamentosService],
    controllers: [MedicamentosController],
    exports: [MedicamentosService],
})
export class MedicamentosModule { }