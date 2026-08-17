import { Module } from '@nestjs/common';

/**
 * 북마크 바운디드 컨텍스트
 * - domain/: BookmarkGroup, Bookmark 엔티티
 * - application/: BookmarkService
 * - infrastructure/: PrismaBookmarkRepository
 * - presentation/: BookmarkController
 */
@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class BookmarkModule {}
