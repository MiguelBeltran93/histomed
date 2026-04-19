import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { ThrottlerModule } from '@nestjs/throttler'
import { APP_FILTER } from '@nestjs/core'
import { appConfig, appConfigSchema, jwtConfig, supabaseConfig } from './config/app.config'
import { AuthModule } from './modules/auth.module'
import { DocumentsModule } from './modules/documents.module'
import { UsersModule } from './modules/users.module'
import { HttpExceptionFilter } from './presentation/filters/http-exception.filter'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, jwtConfig, supabaseConfig],
      validationSchema: appConfigSchema,
      validationOptions: { abortEarly: false },
    }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 60 }]),
    AuthModule,
    DocumentsModule,
    UsersModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}
