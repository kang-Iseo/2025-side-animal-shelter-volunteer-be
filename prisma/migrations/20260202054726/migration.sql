/*
  Warnings:

  - You are about to drop the column `cancelledBy` on the `volunteer_application_cancellations` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[nickname]` on the table `users` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "volunteer_application_cancellations" DROP COLUMN "cancelledBy",
ADD COLUMN     "cancelled_by" TEXT;

-- AlterTable
ALTER TABLE "volunteer_applications" ADD COLUMN     "is_attention_agreed" BOOLEAN DEFAULT false,
ADD COLUMN     "is_notified_allowed" BOOLEAN DEFAULT true;

-- CreateIndex
CREATE INDEX "account_user_id_index" ON "accounts"("user_id");

-- CreateIndex
CREATE INDEX "application_time_slot_volunteer_application_id_index" ON "application_time_slots"("volunteer_application_id");

-- CreateIndex
CREATE INDEX "application_time_slot_volunteer_time_slot_id_index" ON "application_time_slots"("volunteer_time_slot_id");

-- CreateIndex
CREATE INDEX "bookmark_group_user_id_index" ON "bookmark_groups"("user_id");

-- CreateIndex
CREATE INDEX "bookmark_group_category_index" ON "bookmark_groups"("category");

-- CreateIndex
CREATE INDEX "bookmark_bookmark_group_id_index" ON "bookmarks"("bookmark_group_id");

-- CreateIndex
CREATE INDEX "bookmark_volunteer_post_id_index" ON "bookmarks"("volunteer_post_id");

-- CreateIndex
CREATE INDEX "category_type_index" ON "categories"("type");

-- CreateIndex
CREATE INDEX "category_name_index" ON "categories"("name");

-- CreateIndex
CREATE INDEX "file_bucket_entity_column_index" ON "file_bucket"("entity_column");

-- CreateIndex
CREATE INDEX "file_bucket_entity_guid_and_column_index" ON "file_bucket"("entity_guid", "entity_column");

-- CreateIndex
CREATE INDEX "item_type_index" ON "items"("type");

-- CreateIndex
CREATE INDEX "reputation_group_user_id_index" ON "reputation_groups"("user_id");

-- CreateIndex
CREATE INDEX "review_reputation_group_id_index" ON "reviews"("reputation_group_id");

-- CreateIndex
CREATE INDEX "review_writer_id_index" ON "reviews"("writer_id");

-- CreateIndex
CREATE INDEX "review_volunteer_post_id_index" ON "reviews"("volunteer_post_id");

-- CreateIndex
CREATE INDEX "user_location_user_id_index" ON "user_locations"("user_id");

-- CreateIndex
CREATE INDEX "user_location_area_index" ON "user_locations"("area_1", "area_2", "area_3");

-- CreateIndex
CREATE UNIQUE INDEX "users_nickname_key" ON "users"("nickname");

-- CreateIndex
CREATE INDEX "user_status_index" ON "users"("status");

-- CreateIndex
CREATE INDEX "volunteer_application_cancellation_application_id_index" ON "volunteer_application_cancellations"("application_id");

-- CreateIndex
CREATE INDEX "volunteer_application_user_id_index" ON "volunteer_applications"("user_id");

-- CreateIndex
CREATE INDEX "volunteer_application_volunteer_post_id_index" ON "volunteer_applications"("volunteer_post_id");

-- CreateIndex
CREATE INDEX "volunteer_application_status_index" ON "volunteer_applications"("status");

-- CreateIndex
CREATE INDEX "volunteer_application_attended_index" ON "volunteer_applications"("attended");

-- CreateIndex
CREATE INDEX "volunteer_application_is_notified_allowed_index" ON "volunteer_applications"("is_notified_allowed");

-- CreateIndex
CREATE INDEX "volunteer_application_is_attention_agreed_index" ON "volunteer_applications"("is_attention_agreed");

-- CreateIndex
CREATE INDEX "volunteer_post_item_volunteer_post_id_index" ON "volunteer_post_items"("volunteer_post_id");

-- CreateIndex
CREATE INDEX "volunteer_post_item_item_id_index" ON "volunteer_post_items"("item_id");

-- CreateIndex
CREATE INDEX "volunteer_post_item_is_required_index" ON "volunteer_post_items"("is_required");

-- CreateIndex
CREATE INDEX "volunteer_post_author_user_id_index" ON "volunteer_posts"("author_user_id");

-- CreateIndex
CREATE INDEX "volunteer_post_category_id_index" ON "volunteer_posts"("category_id");

-- CreateIndex
CREATE INDEX "volunteer_post_status_index" ON "volunteer_posts"("status");

-- CreateIndex
CREATE INDEX "volunteer_post_date_range_index" ON "volunteer_posts"("start_date", "end_date");

-- CreateIndex
CREATE INDEX "volunteer_post_area_index" ON "volunteer_posts"("area_1", "area_2", "area_3");

-- CreateIndex
CREATE INDEX "volunteer_time_slot_volunteer_post_id_index" ON "volunteer_time_slots"("volunteer_post_id");

-- CreateIndex
CREATE INDEX "volunteer_time_slot_date_index" ON "volunteer_time_slots"("date");

-- CreateIndex
CREATE INDEX "volunteer_time_slot_time_range_index" ON "volunteer_time_slots"("start_time", "end_time");

-- CreateIndex
CREATE INDEX "volunteer_time_slot_status_index" ON "volunteer_time_slots"("status");

-- RenameIndex
ALTER INDEX "file_bucket_deleted_at" RENAME TO "file_bucket_deleted_at_index";

-- RenameIndex
ALTER INDEX "file_bucket_entity_guid" RENAME TO "file_bucket_entity_guid_index";

-- RenameIndex
ALTER INDEX "file_bucket_is_used" RENAME TO "file_bucket_is_used_index";
