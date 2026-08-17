import { Module } from '@nestjs/common';

/**
 * 리뷰/평판 바운디드 컨텍스트
 * - domain/: Review, ReputationGroup 엔티티
 * - application/: ReviewService
 * - infrastructure/: PrismaReviewRepository
 * - presentation/: ReviewController
 */
@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class ReviewModule {}
