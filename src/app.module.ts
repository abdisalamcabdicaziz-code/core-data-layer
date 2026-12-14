import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UsersModule } from "./core/users/users.module.js";
import { CommunitiesModule } from "./core/communities/communities.module.js";

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGO_URI || "mongodb://localhost:27017/core_data_layer"),
    UsersModule,
    CommunitiesModule,
  ],
})
export class AppModule {}
