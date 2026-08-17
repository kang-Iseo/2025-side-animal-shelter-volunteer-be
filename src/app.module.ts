import { Module } from '@nestjs/common';
import { InfrastructureModule } from './infrastructure/infrastructure.module';
import { SharedModule } from './shared/shared.module';
import { HealthModule } from './modules/health/health.module';
import { UserModule } from './modules/user/user.module';
import { VolunteerModule } from './modules/volunteer/volunteer.module';
import { BookmarkModule } from './modules/bookmark/bookmark.module';
import { ReviewModule } from './modules/review/review.module';
import { CategoryModule } from './modules/category/category.module';
import { FileModule } from './modules/file/file.module';

@Module({
  imports: [
    SharedModule,
    InfrastructureModule,
    HealthModule,
    UserModule,
    VolunteerModule,
    BookmarkModule,
    ReviewModule,
    CategoryModule,
    FileModule,
  ],
})
export class AppModule {}
