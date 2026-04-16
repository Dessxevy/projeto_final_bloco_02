import { TypeOrmModule } from "@nestjs/typeorm";
import { MedicamentosController } from "./controller/categoria.controller";
import { Medicamentos } from "./entity/categoria.entities";
import { MedicamentosService } from "./service/categoria.service";
import { Module } from "@nestjs/common";
import { Fornecedor } from "../fornecedor/entities/fornecedor.entity";

@Module({
    imports: [TypeOrmModule.forFeature([Medicamentos, Fornecedor]),],
    providers: [MedicamentosService],
    controllers: [MedicamentosController],
    exports: [MedicamentosService],
})
export class MedicamentosModule { }