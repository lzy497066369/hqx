SET @has_user_agent := (
  SELECT COUNT(*)
  FROM information_schema.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE()
    AND TABLE_NAME = 'sys_operation_log'
    AND COLUMN_NAME = 'user_agent'
);
SET @sql := IF(@has_user_agent = 0, 'ALTER TABLE `sys_operation_log` ADD COLUMN `user_agent` VARCHAR(255) DEFAULT NULL AFTER `ip`', 'SELECT 1');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
