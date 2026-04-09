-- SQLite compatible SQL file

-- Table structure for table `auth_group`
DROP TABLE IF EXISTS `auth_group`;
CREATE TABLE `auth_group` (
  `id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `name` TEXT NOT NULL,
  UNIQUE (`name`)
);

-- Table structure for table `auth_group_permissions`
DROP TABLE IF EXISTS `auth_group_permissions`;
CREATE TABLE `auth_group_permissions` (
  `id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `group_id` INTEGER NOT NULL,
  `permission_id` INTEGER NOT NULL,
  UNIQUE (`group_id`, `permission_id`)
);

-- Table structure for table `auth_permission`
DROP TABLE IF EXISTS `auth_permission`;
CREATE TABLE `auth_permission` (
  `id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `name` TEXT NOT NULL,
  `content_type_id` INTEGER NOT NULL,
  `codename` TEXT NOT NULL,
  UNIQUE (`content_type_id`, `codename`)
);

-- Table structure for table `auth_user`
DROP TABLE IF EXISTS `auth_user`;
CREATE TABLE `auth_user` (
  `id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `password` TEXT NOT NULL,
  `last_login` TEXT DEFAULT NULL,
  `is_superuser` INTEGER NOT NULL,
  `username` TEXT NOT NULL,
  `first_name` TEXT NOT NULL,
  `last_name` TEXT NOT NULL,
  `email` TEXT NOT NULL,
  `is_staff` INTEGER NOT NULL,
  `is_active` INTEGER NOT NULL,
  `date_joined` TEXT NOT NULL,
  UNIQUE (`username`)
);

-- Table structure for table `auth_user_groups`
DROP TABLE IF EXISTS `auth_user_groups`;
CREATE TABLE `auth_user_groups` (
  `id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `user_id` INTEGER NOT NULL,
  `group_id` INTEGER NOT NULL,
  UNIQUE (`user_id`, `group_id`)
);

-- Table structure for table `auth_user_user_permissions`
DROP TABLE IF EXISTS `auth_user_user_permissions`;
CREATE TABLE `auth_user_user_permissions` (
  `id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `user_id` INTEGER NOT NULL,
  `permission_id` INTEGER NOT NULL,
  UNIQUE (`user_id`, `permission_id`)
);

-- Table structure for table `collectweb_admin`
DROP TABLE IF EXISTS `collectweb_admin`;
CREATE TABLE `collectweb_admin` (
  `id` TEXT NOT NULL PRIMARY KEY,
  `password` TEXT DEFAULT NULL
);

-- Table structure for table `collectweb_mocatest`
DROP TABLE IF EXISTS `collectweb_mocatest`;
CREATE TABLE `collectweb_mocatest` (
  `testId` TEXT NOT NULL,
  `testDate` TEXT NOT NULL DEFAULT '0000-00-00',
  `totalScore` INTEGER DEFAULT NULL,
  `audio` TEXT DEFAULT NULL,
  `record_id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `startTime` TEXT DEFAULT NULL
);

-- Table structure for table `collectweb_pictest`
DROP TABLE IF EXISTS `collectweb_pictest`;
CREATE TABLE `collectweb_pictest` (
  `testId` TEXT NOT NULL,
  `testDate` TEXT NOT NULL DEFAULT '0000-00-00',
  `audio` TEXT DEFAULT NULL,
  `record_id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `startTime` TEXT DEFAULT NULL
);

-- Table structure for table `collectweb_pictest2`
DROP TABLE IF EXISTS `collectweb_pictest2`;
CREATE TABLE `collectweb_pictest2` (
  `record_id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `testId` TEXT NOT NULL,
  `testDate` TEXT DEFAULT NULL,
  `audio` BLOB
);

-- Table structure for table `collectweb_questiontest`
DROP TABLE IF EXISTS `collectweb_questiontest`;
CREATE TABLE `collectweb_questiontest` (
  `testId` TEXT NOT NULL,
  `testDate` TEXT NOT NULL DEFAULT '0000-00-00',
  `totalScore` INTEGER DEFAULT NULL,
  `audio` TEXT DEFAULT NULL,
  `record_id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `startTime` TEXT DEFAULT NULL
);

-- Table structure for table `collectweb_user`
DROP TABLE IF EXISTS `collectweb_user`;
CREATE TABLE `collectweb_user` (
  `id` TEXT NOT NULL PRIMARY KEY,
  `password` TEXT NOT NULL,
  `name` TEXT DEFAULT NULL,
  `gender` TEXT DEFAULT NULL,
  `age` TEXT DEFAULT NULL,
  `phonenumber` TEXT DEFAULT NULL,
  `education` TEXT DEFAULT NULL,
  `workout` TEXT DEFAULT NULL,
  `readnwrite` TEXT DEFAULT NULL,
  `sleeping` TEXT DEFAULT NULL,
  `smoking` TEXT DEFAULT NULL,
  `diet` TEXT DEFAULT NULL,
  `environment` TEXT DEFAULT NULL,
  `ADhistory` TEXT DEFAULT NULL,
  `disease` TEXT DEFAULT NULL,
  `TBI` TEXT DEFAULT NULL,
  `quitsmoke` TEXT DEFAULT NULL,
  `smokedeep` TEXT DEFAULT NULL,
  `salary` TEXT DEFAULT NULL
);

-- Table structure for table `django_admin_log`
DROP TABLE IF EXISTS `django_admin_log`;
CREATE TABLE `django_admin_log` (
  `id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `action_time` TEXT NOT NULL,
  `object_id` TEXT,
  `object_repr` TEXT NOT NULL,
  `action_flag` INTEGER NOT NULL,
  `change_message` TEXT NOT NULL,
  `content_type_id` INTEGER DEFAULT NULL,
  `user_id` INTEGER NOT NULL
);

-- Table structure for table `django_content_type`
DROP TABLE IF EXISTS `django_content_type`;
CREATE TABLE `django_content_type` (
  `id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `app_label` TEXT NOT NULL,
  `model` TEXT NOT NULL,
  UNIQUE (`app_label`, `model`)
);

-- Table structure for table `django_migrations`
DROP TABLE IF EXISTS `django_migrations`;
CREATE TABLE `django_migrations` (
  `id` INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  `app` TEXT NOT NULL,
  `name` TEXT NOT NULL,
  `applied` TEXT NOT NULL
);

-- Table structure for table `django_session`
DROP TABLE IF EXISTS `django_session`;
CREATE TABLE `django_session` (
  `session_key` TEXT NOT NULL PRIMARY KEY,
  `session_data` TEXT NOT NULL,
  `expire_date` TEXT NOT NULL
);

-- Dumping data for table `auth_permission`
INSERT INTO `auth_permission` VALUES (1,'Can add log entry',1,'add_logentry');
INSERT INTO `auth_permission` VALUES (2,'Can change log entry',1,'change_logentry');
INSERT INTO `auth_permission` VALUES (3,'Can delete log entry',1,'delete_logentry');
INSERT INTO `auth_permission` VALUES (4,'Can view log entry',1,'view_logentry');
INSERT INTO `auth_permission` VALUES (5,'Can add permission',2,'add_permission');
INSERT INTO `auth_permission` VALUES (6,'Can change permission',2,'change_permission');
INSERT INTO `auth_permission` VALUES (7,'Can delete permission',2,'delete_permission');
INSERT INTO `auth_permission` VALUES (8,'Can view permission',2,'view_permission');
INSERT INTO `auth_permission` VALUES (9,'Can add group',3,'add_group');
INSERT INTO `auth_permission` VALUES (10,'Can change group',3,'change_group');
INSERT INTO `auth_permission` VALUES (11,'Can delete group',3,'delete_group');
INSERT INTO `auth_permission` VALUES (12,'Can view group',3,'view_group');
INSERT INTO `auth_permission` VALUES (13,'Can add user',4,'add_user');
INSERT INTO `auth_permission` VALUES (14,'Can change user',4,'change_user');
INSERT INTO `auth_permission` VALUES (15,'Can delete user',4,'delete_user');
INSERT INTO `auth_permission` VALUES (16,'Can view user',4,'view_user');
INSERT INTO `auth_permission` VALUES (17,'Can add content type',5,'add_contenttype');
INSERT INTO `auth_permission` VALUES (18,'Can change content type',5,'change_contenttype');
INSERT INTO `auth_permission` VALUES (19,'Can delete content type',5,'delete_contenttype');
INSERT INTO `auth_permission` VALUES (20,'Can view content type',5,'view_contenttype');
INSERT INTO `auth_permission` VALUES (21,'Can add session',6,'add_session');
INSERT INTO `auth_permission` VALUES (22,'Can change session',6,'change_session');
INSERT INTO `auth_permission` VALUES (23,'Can delete session',6,'delete_session');
INSERT INTO `auth_permission` VALUES (24,'Can view session',6,'view_session');
INSERT INTO `auth_permission` VALUES (25,'Can add admin',7,'add_admin');
INSERT INTO `auth_permission` VALUES (26,'Can change admin',7,'change_admin');
INSERT INTO `auth_permission` VALUES (27,'Can delete admin',7,'delete_admin');
INSERT INTO `auth_permission` VALUES (28,'Can view admin',7,'view_admin');
INSERT INTO `auth_permission` VALUES (29,'Can add user',8,'add_user');
INSERT INTO `auth_permission` VALUES (30,'Can change user',8,'change_user');
INSERT INTO `auth_permission` VALUES (31,'Can delete user',8,'delete_user');
INSERT INTO `auth_permission` VALUES (32,'Can view user',8,'view_user');
INSERT INTO `auth_permission` VALUES (33,'Can add form',9,'add_form');
INSERT INTO `auth_permission` VALUES (34,'Can change form',9,'change_form');
INSERT INTO `auth_permission` VALUES (35,'Can delete form',9,'delete_form');
INSERT INTO `auth_permission` VALUES (36,'Can view form',9,'view_form');
INSERT INTO `auth_permission` VALUES (37,'Can add pic test',10,'add_pictest');
INSERT INTO `auth_permission` VALUES (38,'Can change pic test',10,'change_pictest');
INSERT INTO `auth_permission` VALUES (39,'Can delete pic test',10,'delete_pictest');
INSERT INTO `auth_permission` VALUES (40,'Can view pic test',10,'view_pictest');
INSERT INTO `auth_permission` VALUES (41,'Can add question test',11,'add_questiontest');
INSERT INTO `auth_permission` VALUES (42,'Can change question test',11,'change_questiontest');
INSERT INTO `auth_permission` VALUES (43,'Can delete question test',11,'delete_questiontest');
INSERT INTO `auth_permission` VALUES (44,'Can view question test',11,'view_questiontest');

-- Dumping data for table `auth_user`
INSERT INTO `auth_user` VALUES (1,'pbkdf2_sha256$150000$nrL3iRwFWRA9$L/hBZZQpJzx3Byx13k0zEWsBCFn1egOcCQJDCIDrPTQ=','2024-07-11 06:37:40.651139',1,'xiaohei','','','2665357176@qq.com',1,1,'2024-07-11 06:37:09.396248');

-- Dumping data for table `collectweb_admin`
INSERT INTO `collectweb_admin` VALUES ('12345','12345');

-- Dumping data for table `collectweb_mocatest`
INSERT INTO `collectweb_mocatest` VALUES ('11','2025-04-01',10,'moca/audio/MoCAAudio_11_2025-04-01_17-10-20.wav',4,'1743498588');

-- Dumping data for table `collectweb_pictest`
INSERT INTO `collectweb_pictest` VALUES ('11','2025-04-01','picTest/audio/PicAudio_11_2025-04-01_17-37-20.wav',73,'1743500236');

-- Dumping data for table `collectweb_questiontest`
INSERT INTO `collectweb_questiontest` VALUES ('11','2025-04-01',11,'mmse/audio/MMSEAudio_11_2025-04-01_17-09-30.wav',34,'1743498547');

-- Dumping data for table `collectweb_user`
INSERT INTO `collectweb_user` VALUES ('11','11','11','','2025-03-29','13124243233','','','','','','','','','','','','','');

-- Dumping data for table `django_content_type`
INSERT INTO `django_content_type` VALUES (1,'admin','logentry');
INSERT INTO `django_content_type` VALUES (3,'auth','group');
INSERT INTO `django_content_type` VALUES (2,'auth','permission');
INSERT INTO `django_content_type` VALUES (4,'auth','user');
INSERT INTO `django_content_type` VALUES (7,'collectWeb','admin');
INSERT INTO `django_content_type` VALUES (9,'collectWeb','form');
INSERT INTO `django_content_type` VALUES (10,'collectWeb','pictest');
INSERT INTO `django_content_type` VALUES (11,'collectWeb','questiontest');
INSERT INTO `django_content_type` VALUES (8,'collectWeb','user');
INSERT INTO `django_content_type` VALUES (5,'contenttypes','contenttype');
INSERT INTO `django_content_type` VALUES (6,'sessions','session');

-- Dumping data for table `django_migrations`
INSERT INTO `django_migrations` VALUES (1,'contenttypes','0001_initial','2024-07-09 09:44:17.270973');
INSERT INTO `django_migrations` VALUES (2,'auth','0001_initial','2024-07-09 09:44:17.404399');
INSERT INTO `django_migrations` VALUES (3,'admin','0001_initial','2024-07-09 09:44:17.823572');
INSERT INTO `django_migrations` VALUES (4,'admin','0002_logentry_remove_auto_add','2024-07-09 09:44:17.919832');
INSERT INTO `django_migrations` VALUES (5,'admin','0003_logentry_add_action_flag_choices','2024-07-09 09:44:17.927832');
INSERT INTO `django_migrations` VALUES (6,'contenttypes','0002_remove_content_type_name','2024-07-09 09:44:17.999491');
INSERT INTO `django_migrations` VALUES (7,'auth','0002_alter_permission_name_max_length','2024-07-09 09:44:18.050206');
INSERT INTO `django_migrations` VALUES (8,'auth','0003_alter_user_email_max_length','2024-07-09 09:44:18.071181');
INSERT INTO `django_migrations` VALUES (9,'auth','0004_alter_user_username_opts','2024-07-09 09:44:18.078177');
INSERT INTO `django_migrations` VALUES (10,'auth','0005_alter_user_last_login_null','2024-07-09 09:44:18.132647');
INSERT INTO `django_migrations` VALUES (11,'auth','0006_require_contenttypes_0002','2024-07-09 09:44:18.135649');
INSERT INTO `django_migrations` VALUES (12,'auth','0007_alter_validators_add_error_messages','2024-07-09 09:44:18.141647');
INSERT INTO `django_migrations` VALUES (13,'auth','0008_alter_user_username_max_length','2024-07-09 09:44:18.194143');
INSERT INTO `django_migrations` VALUES (14,'auth','0009_alter_user_last_name_max_length','2024-07-09 09:44:18.245998');
INSERT INTO `django_migrations` VALUES (15,'auth','0010_alter_group_name_max_length','2024-07-09 09:44:18.261910');
INSERT INTO `django_migrations` VALUES (16,'auth','0011_update_proxy_permissions','2024-07-09 09:44:18.269910');
INSERT INTO `django_migrations` VALUES (17,'sessions','0001_initial','2024-07-09 09:44:18.288219');
INSERT INTO `django_migrations` VALUES (20,'collectWeb','0001_initial','2024-07-20 08:19:18.122312');
INSERT INTO `django_migrations` VALUES (21,'auth','0012_alter_user_first_name_max_length','2024-07-20 12:14:58.188714');
INSERT INTO `django_migrations` VALUES (22,'collectWeb','0002_user_adhistory_user_tbi_user_diet_user_disease_and_more','2024-07-25 02:52:09.925896');
INSERT INTO `django_migrations` VALUES (23,'collectWeb','0003_alter_user_diet','2024-09-15 08:38:18.585541');

-- Dumping data for table `django_session`
INSERT INTO `django_session` VALUES ('5ogoin8klm8me86idw9hsj1netldl4uk','eyJyZWlkIjoiMjIiLCJBZG1pbmlkIjoiMTIzNDUiLCJpZCI6IjExIn0:1tzvAS:y934Zk79G9RJFoMV-1bDeV5yAy5qi7qOaapYlCRg_UQ','2025-04-16 10:17:56.737880');
INSERT INTO `django_session` VALUES ('6fvh0u26e80ag9ywgmz2qy5aetbzhxrg','.eJyrVipKzUxRslIyVNJRgjMcU3Iz8yA8I2MTpVoAxcoJ6g:1svbKo:UxCusQW0sj3to05rH8ti4gUjx6XW0R4_tctAlfPVEX8','2024-10-15 11:46:30.463749');
INSERT INTO `django_session` VALUES ('8j2pscn1qwon6bayj0es701nut1r30ji','eyJBZG1pbmlkIjoiMTIzNDUifQ:1sfbm5:AUB_qL8qaa9OAhqDWcRT4ap7rhFvdvmtA--T2c3rbj8','2024-09-01 09:00:33.784017');
INSERT INTO `django_session` VALUES ('ggvq306a5dpkj253chopc1herenhdg5v','eyJBZG1pbmlkIjoiMTIzNDUifQ:1sfc5K:dDwvfeKmfJZiZ2H_Vtcm4zTFXBJy_pNS9EZigsdqGHU','2024-09-01 09:20:26.703596');
INSERT INTO `django_session` VALUES ('jljpkqaymfos294vtqypyd9q315c1hek','.eJyrVipKzUxRslIyNFLSUXJMyc3Mg3KNTUyBIhCOUi0A36QKUQ:1sfb1I:5wUur6Jry4ArkkC729p_BubmNC0A3kLqvke4NOz1lpU','2024-09-01 08:12:12.337377');
INSERT INTO `django_session` VALUES ('kzu914tgn370a9x9jzj0doo87ap2okee','.eJyrVipKzUxRslIyNFLSUXJMyc3Mg3KNTUyBIhCOUi0A36QKUQ:1sfbZT:TGMjLoEux9StM21dgXdhnm1yAwYDDFSRuBlYq8zgU60','2024-09-01 08:47:31.516249');
INSERT INTO `django_session` VALUES ('lcp9o6d0gzelwhmkkqyx0olqx3rftbra','eyJyZWlkIjoiMjIifQ:1tzw0y:yaUEP1qjJVFuXzeU8mdtZmMCqCV0eTY6GCd4iCfr--U','2025-04-16 11:12:12.114725');
INSERT INTO `django_session` VALUES ('mpo45nomsk76pelniawe1r21iq98hvh3','eyJyZWlkIjoiMSJ9:1sVQfs:gBqfkYRWSH0eQyTWistv8BPnnOadIbHpaoWzGpOjsmk','2024-08-04 07:08:04.557555');
INSERT INTO `django_session` VALUES ('pvwzskp7lozm2027bja4n2prhz67qbbr','eyJyZWlkIjoiMTIifQ:1sgcEd:jeDE3LI0lcFmlVN9jzV_2kt5euGAdfLq-Ciu7eUGUBU','2024-09-04 03:42:11.297104');
INSERT INTO `django_session` VALUES ('rrc2mstywmqxd7svknvzzf0t5tmdjq41','eyJyZWlkIjoiMTIiLCJBZG1pbmlkIjoiMTIzNDUifQ:1sgcCB:NQqggDpQUXWAWCrlpnMEDv67UpYumiljQb6t205kJH8','2024-09-04 03:39:39.165405');
INSERT INTO `django_session` VALUES ('uc76q7pslbvup3tbwhngztg7otv90ar5','.eJyrVspMUbJSMlTSUSpKhTBBbMeU3Mw8CNfI2MRUqRYA1N8KUA:1sfcvp:GmkNUkiqse6_YxhHqCTEf9lD0babdls5f7AnI1N3HXw','2024-09-01 10:14:41.103151');
INSERT INTO `django_session` VALUES ('vvss20gr4ep4zs0qi67kq9ybj50iifjt','eyJyZWlkIjoiMSIsIkFkbWluaWQiOiIxMjM0NSIsImlkIjoiNCJ9:1tKHEX:5cgGD__IfW93S6m9QXkcrmkLs44cPzV9EaN9Ke9Prrs','2024-12-22 13:22:01.952422');
INSERT INTO `django_session` VALUES ('yd1yfyih1ayu5qy58w9lvzju1kp1rwtt','eyJyZWlkIjoiMTIifQ:1sgcKe:EgHUdkU5_XSJYVegHtrrdGB7jKmvf0iQBlm7b1XQJT4','2024-09-04 03:48:24.389127');