import { Module } from '@nestjs/common';

/**
 * 파일 바운디드 컨텍스트
 * - domain/: FileBucket 엔티티
 * - application/: FileService
 * - infrastructure/: PrismaFileRepository
 * - presentation/: FileController
 */
@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class FileModule {}
