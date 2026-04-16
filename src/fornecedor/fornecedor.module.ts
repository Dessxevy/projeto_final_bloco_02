import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Fornecedor } from "./entities/fornecedor.entity";
import { FornecedorController } from "./controller/fornecedor.controller";
import { FornecedorService } from "./service/fornecedor.service";

@Module({
    imports: [TypeOrmModule.forFeature([Fornecedor])],
    controllers: [FornecedorController],
    providers: [FornecedorService],
    exports: [FornecedorService] 
})
export class FornecedorModule { }