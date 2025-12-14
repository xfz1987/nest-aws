import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver } from '@nestjs/apollo';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';
import type { ApolloDriverConfig } from '@nestjs/apollo';

@Module({
  imports: [
    // 配置 GraphQL 模块
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true, // 使用内存模式，不生成文件
      sortSchema: true,
      playground: true,
      introspection: true,
    }),
    ConfigModule.forRoot({
      isGlobal: true, // 全局可用，无需在其他模块重复导入
      envFilePath: '.env.local', // 指定 .env 路径（默认就是根目录）
    }),
    UserModule,
    PrismaModule,
  ],
})
export class AppModule {}
