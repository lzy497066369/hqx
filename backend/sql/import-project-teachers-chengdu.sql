-- 从另一套系统的 admin 账号导入项目老师。
-- 约定：
-- 1. 来源 admin 超级管理员账号不导入，避免覆盖本系统管理员。
-- 2. 其余 22 个业务账号统一设置为后台项目老师。
-- 3. 初始密码与账号一致；首次登录时系统会自动升级为 scrypt 密码哈希。
-- 4. 脚本可重复执行：同名用户会被整理到指定部门、角色和初始密码。

SET NAMES utf8mb4;
SET @@session.time_zone = '+08:00';

START TRANSACTION;

DROP TEMPORARY TABLE IF EXISTS `tmp_import_project_teachers`;
CREATE TEMPORARY TABLE `tmp_import_project_teachers` (
  `username` VARCHAR(64) NOT NULL,
  `real_name` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`username`)
) ENGINE = MEMORY DEFAULT CHARSET = utf8mb4;

INSERT INTO `tmp_import_project_teachers` (`username`, `real_name`) VALUES
  ('17631011497', '满目星河'),
  ('KN', '科农'),
  ('czy123', '陈治宇'),
  ('15843431749', 'hujq'),
  ('huangsy123', '黄诗雨'),
  ('wwz123', '魏旺子'),
  ('hut123', '胡托'),
  ('qwz123', '乔文昭'),
  ('wxl123', '王鑫麓'),
  ('feng123', '冯晶'),
  ('shao123', '邵笔莹'),
  ('xin123', '辛文波'),
  ('zhang123', '张慧玲'),
  ('ph1234', '彭红'),
  ('ding123', '丁丹茹'),
  ('deng123', '邓清文'),
  ('wang123', '王志宇'),
  ('yue123', '岳敬'),
  ('guo123', '郭鹏飞'),
  ('lmy123', '刘梦瑶'),
  ('lx1234', '李响'),
  ('wjk123', '王敬克');

-- 确保目标部门存在；如果已有“项目”部门，则将“项目-成都”挂在其下。
INSERT INTO `sys_dept` (
  `parent_id`,
  `name`,
  `status`,
  `remark`,
  `sort_num`,
  `ancestors`,
  `dept_type`,
  `parent_name`,
  `full_name`,
  `path`,
  `phone`,
  `email`,
  `leader`,
  `children_count`,
  `is_leaf`,
  `created_at`,
  `updated_at`
)
SELECT
  parent.`id`,
  '项目-成都',
  1,
  '项目老师账号导入部门',
  11,
  parent.`ancestors`,
  'dept',
  parent.`name`,
  '项目-成都',
  NULL,
  NULL,
  NULL,
  NULL,
  0,
  1,
  NOW(),
  NOW()
FROM (
  SELECT
    `id`,
    `name`,
    `ancestors`
  FROM `sys_dept`
  WHERE `name` = '项目'
  ORDER BY `id` ASC
  LIMIT 1
) parent
WHERE NOT EXISTS (
  SELECT 1
  FROM `sys_dept`
  WHERE `name` = '项目-成都'
);

INSERT INTO `sys_dept` (
  `parent_id`,
  `name`,
  `status`,
  `remark`,
  `sort_num`,
  `ancestors`,
  `dept_type`,
  `parent_name`,
  `full_name`,
  `path`,
  `phone`,
  `email`,
  `leader`,
  `children_count`,
  `is_leaf`,
  `created_at`,
  `updated_at`
)
SELECT
  NULL,
  '项目-成都',
  1,
  '项目老师账号导入部门',
  11,
  NULL,
  'dept',
  NULL,
  '项目-成都',
  NULL,
  NULL,
  NULL,
  NULL,
  0,
  1,
  NOW(),
  NOW()
WHERE NOT EXISTS (
  SELECT 1
  FROM `sys_dept`
  WHERE `name` = '项目-成都'
);

-- 确保项目老师角色存在。
INSERT INTO `sys_role` (
  `portal_type`,
  `code`,
  `name`,
  `remark`,
  `status`,
  `created_at`,
  `updated_at`
)
SELECT
  'admin',
  'project_teacher',
  '项目老师',
  '负责政策解析、项目审核和材料检查',
  1,
  NOW(),
  NOW()
WHERE NOT EXISTS (
  SELECT 1
  FROM `sys_role`
  WHERE `portal_type` = 'admin'
    AND `code` = 'project_teacher'
);

-- 创建或整理用户。密码先以明文保存，首次登录时由系统自动哈希。
INSERT INTO `sys_user` (
  `portal_type`,
  `username`,
  `password`,
  `real_name`,
  `home_path`,
  `dept_id`,
  `dept_name`,
  `remark`,
  `status`,
  `created_at`,
  `updated_at`
)
SELECT
  'admin',
  source.`username`,
  source.`username`,
  source.`real_name`,
  '/Dashboard/Workspace',
  dept.`id`,
  dept.`name`,
  '从另一套系统导入的项目老师，初始密码与账号一致',
  1,
  NOW(),
  NOW()
FROM `tmp_import_project_teachers` source
JOIN `sys_dept` dept
  ON dept.`name` = '项目-成都'
ON DUPLICATE KEY UPDATE
  `portal_type` = VALUES(`portal_type`),
  `password` = VALUES(`password`),
  `real_name` = VALUES(`real_name`),
  `home_path` = VALUES(`home_path`),
  `dept_id` = VALUES(`dept_id`),
  `dept_name` = VALUES(`dept_name`),
  `remark` = VALUES(`remark`),
  `status` = VALUES(`status`),
  `updated_at` = NOW();

-- 统一为项目老师角色，避免历史角色残留。
DELETE user_role
FROM `sys_user_role` user_role
JOIN `sys_user` user
  ON user.`id` = user_role.`user_id`
JOIN `tmp_import_project_teachers` source
  ON source.`username` = user.`username`;

INSERT INTO `sys_user_role` (
  `user_id`,
  `role_id`,
  `created_at`,
  `updated_at`
)
SELECT
  user.`id`,
  role.`id`,
  NOW(),
  NOW()
FROM `sys_user` user
JOIN `tmp_import_project_teachers` source
  ON source.`username` = user.`username`
JOIN `sys_role` role
  ON role.`portal_type` = 'admin'
 AND role.`code` = 'project_teacher'
WHERE NOT EXISTS (
  SELECT 1
  FROM `sys_user_role` existing
  WHERE existing.`user_id` = user.`id`
    AND existing.`role_id` = role.`id`
);

-- 执行后核对导入结果。
SELECT
  user.`username`,
  user.`real_name`,
  user.`dept_name`,
  role.`name` AS `role_name`,
  user.`status`
FROM `sys_user` user
JOIN `tmp_import_project_teachers` source
  ON source.`username` = user.`username`
LEFT JOIN `sys_user_role` user_role
  ON user_role.`user_id` = user.`id`
LEFT JOIN `sys_role` role
  ON role.`id` = user_role.`role_id`
ORDER BY user.`id`;

DROP TEMPORARY TABLE `tmp_import_project_teachers`;

COMMIT;
