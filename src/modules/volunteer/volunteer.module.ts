import { Module } from '@nestjs/common';

/**
 * 봉사 바운디드 컨텍스트
 * - domain/: VolunteerPost, VolunteerTimeSlot, VolunteerApplication 등
 * - application/: VolunteerService
 * - infrastructure/: PrismaVolunteerRepository
 * - presentation/: VolunteerController
 */
@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class VolunteerModule {}
