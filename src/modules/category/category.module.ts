import { Module } from '@nestjs/common';

/**
 * 카테고리 바운디드 컨텍스트
 * - domain/: Category 엔티티
 * - application/: CategoryService
 * - infrastructure/: PrismaCategoryRepository
 * - presentation/: CategoryController
 */
@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class CategoryModule {}
