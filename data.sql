-- MySQL dump 10.13  Distrib 8.0.29, for Win64 (x86_64)
--
-- Host: localhost    Database: collectweb
-- ------------------------------------------------------
-- Server version	8.0.29

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `auth_group`
--

DROP TABLE IF EXISTS `auth_group`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_group` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_group`
--

LOCK TABLES `auth_group` WRITE;
/*!40000 ALTER TABLE `auth_group` DISABLE KEYS */;
/*!40000 ALTER TABLE `auth_group` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auth_group_permissions`
--

DROP TABLE IF EXISTS `auth_group_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_group_permissions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `group_id` int NOT NULL,
  `permission_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `auth_group_permissions_group_id_permission_id_0cd325b0_uniq` (`group_id`,`permission_id`),
  KEY `auth_group_permissio_permission_id_84c5c92e_fk_auth_perm` (`permission_id`),
  CONSTRAINT `auth_group_permissio_permission_id_84c5c92e_fk_auth_perm` FOREIGN KEY (`permission_id`) REFERENCES `auth_permission` (`id`),
  CONSTRAINT `auth_group_permissions_group_id_b120cbf9_fk_auth_group_id` FOREIGN KEY (`group_id`) REFERENCES `auth_group` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_group_permissions`
--

LOCK TABLES `auth_group_permissions` WRITE;
/*!40000 ALTER TABLE `auth_group_permissions` DISABLE KEYS */;
/*!40000 ALTER TABLE `auth_group_permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auth_permission`
--

DROP TABLE IF EXISTS `auth_permission`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_permission` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `content_type_id` int NOT NULL,
  `codename` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `auth_permission_content_type_id_codename_01ab375a_uniq` (`content_type_id`,`codename`),
  CONSTRAINT `auth_permission_content_type_id_2f476e4b_fk_django_co` FOREIGN KEY (`content_type_id`) REFERENCES `django_content_type` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=45 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_permission`
--

LOCK TABLES `auth_permission` WRITE;
/*!40000 ALTER TABLE `auth_permission` DISABLE KEYS */;
INSERT INTO `auth_permission` VALUES (1,'Can add log entry',1,'add_logentry'),(2,'Can change log entry',1,'change_logentry'),(3,'Can delete log entry',1,'delete_logentry'),(4,'Can view log entry',1,'view_logentry'),(5,'Can add permission',2,'add_permission'),(6,'Can change permission',2,'change_permission'),(7,'Can delete permission',2,'delete_permission'),(8,'Can view permission',2,'view_permission'),(9,'Can add group',3,'add_group'),(10,'Can change group',3,'change_group'),(11,'Can delete group',3,'delete_group'),(12,'Can view group',3,'view_group'),(13,'Can add user',4,'add_user'),(14,'Can change user',4,'change_user'),(15,'Can delete user',4,'delete_user'),(16,'Can view user',4,'view_user'),(17,'Can add content type',5,'add_contenttype'),(18,'Can change content type',5,'change_contenttype'),(19,'Can delete content type',5,'delete_contenttype'),(20,'Can view content type',5,'view_contenttype'),(21,'Can add session',6,'add_session'),(22,'Can change session',6,'change_session'),(23,'Can delete session',6,'delete_session'),(24,'Can view session',6,'view_session'),(25,'Can add admin',7,'add_admin'),(26,'Can change admin',7,'change_admin'),(27,'Can delete admin',7,'delete_admin'),(28,'Can view admin',7,'view_admin'),(29,'Can add user',8,'add_user'),(30,'Can change user',8,'change_user'),(31,'Can delete user',8,'delete_user'),(32,'Can view user',8,'view_user'),(33,'Can add form',9,'add_form'),(34,'Can change form',9,'change_form'),(35,'Can delete form',9,'delete_form'),(36,'Can view form',9,'view_form'),(37,'Can add pic test',10,'add_pictest'),(38,'Can change pic test',10,'change_pictest'),(39,'Can delete pic test',10,'delete_pictest'),(40,'Can view pic test',10,'view_pictest'),(41,'Can add question test',11,'add_questiontest'),(42,'Can change question test',11,'change_questiontest'),(43,'Can delete question test',11,'delete_questiontest'),(44,'Can view question test',11,'view_questiontest');
/*!40000 ALTER TABLE `auth_permission` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auth_user`
--

DROP TABLE IF EXISTS `auth_user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_user` (
  `id` int NOT NULL AUTO_INCREMENT,
  `password` varchar(128) NOT NULL,
  `last_login` datetime(6) DEFAULT NULL,
  `is_superuser` tinyint(1) NOT NULL,
  `username` varchar(150) NOT NULL,
  `first_name` varchar(150) NOT NULL,
  `last_name` varchar(150) NOT NULL,
  `email` varchar(254) NOT NULL,
  `is_staff` tinyint(1) NOT NULL,
  `is_active` tinyint(1) NOT NULL,
  `date_joined` datetime(6) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_user`
--

LOCK TABLES `auth_user` WRITE;
/*!40000 ALTER TABLE `auth_user` DISABLE KEYS */;
INSERT INTO `auth_user` VALUES (1,'pbkdf2_sha256$150000$nrL3iRwFWRA9$L/hBZZQpJzx3Byx13k0zEWsBCFn1egOcCQJDCIDrPTQ=','2024-07-11 06:37:40.651139',1,'xiaohei','','','2665357176@qq.com',1,1,'2024-07-11 06:37:09.396248');
/*!40000 ALTER TABLE `auth_user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auth_user_groups`
--

DROP TABLE IF EXISTS `auth_user_groups`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_user_groups` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `group_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `auth_user_groups_user_id_group_id_94350c0c_uniq` (`user_id`,`group_id`),
  KEY `auth_user_groups_group_id_97559544_fk_auth_group_id` (`group_id`),
  CONSTRAINT `auth_user_groups_group_id_97559544_fk_auth_group_id` FOREIGN KEY (`group_id`) REFERENCES `auth_group` (`id`),
  CONSTRAINT `auth_user_groups_user_id_6a12ed8b_fk_auth_user_id` FOREIGN KEY (`user_id`) REFERENCES `auth_user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_user_groups`
--

LOCK TABLES `auth_user_groups` WRITE;
/*!40000 ALTER TABLE `auth_user_groups` DISABLE KEYS */;
/*!40000 ALTER TABLE `auth_user_groups` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auth_user_user_permissions`
--

DROP TABLE IF EXISTS `auth_user_user_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_user_user_permissions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `permission_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `auth_user_user_permissions_user_id_permission_id_14a6b632_uniq` (`user_id`,`permission_id`),
  KEY `auth_user_user_permi_permission_id_1fbb5f2c_fk_auth_perm` (`permission_id`),
  CONSTRAINT `auth_user_user_permi_permission_id_1fbb5f2c_fk_auth_perm` FOREIGN KEY (`permission_id`) REFERENCES `auth_permission` (`id`),
  CONSTRAINT `auth_user_user_permissions_user_id_a95ead1b_fk_auth_user_id` FOREIGN KEY (`user_id`) REFERENCES `auth_user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_user_user_permissions`
--

LOCK TABLES `auth_user_user_permissions` WRITE;
/*!40000 ALTER TABLE `auth_user_user_permissions` DISABLE KEYS */;
/*!40000 ALTER TABLE `auth_user_user_permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `collectweb_admin`
--

DROP TABLE IF EXISTS `collectweb_admin`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `collectweb_admin` (
  `id` varchar(25) NOT NULL,
  `password` varchar(25) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `collectweb_admin`
--

LOCK TABLES `collectweb_admin` WRITE;
/*!40000 ALTER TABLE `collectweb_admin` DISABLE KEYS */;
INSERT INTO `collectweb_admin` VALUES ('12345','12345');
/*!40000 ALTER TABLE `collectweb_admin` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `collectweb_mocatest`
--

DROP TABLE IF EXISTS `collectweb_mocatest`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `collectweb_mocatest` (
  `testId` varchar(55) NOT NULL,
  `testDate` varchar(20) NOT NULL DEFAULT '0000-00-00',
  `totalScore` int DEFAULT NULL,
  `audio` varchar(120) DEFAULT NULL,
  `record_id` int NOT NULL AUTO_INCREMENT,
  `startTime` varchar(40) DEFAULT NULL,
  PRIMARY KEY (`record_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `collectweb_mocatest`
--

LOCK TABLES `collectweb_mocatest` WRITE;
/*!40000 ALTER TABLE `collectweb_mocatest` DISABLE KEYS */;
INSERT INTO `collectweb_mocatest` VALUES ('11','2025-04-01',10,'moca/audio/MoCAAudio_11_2025-04-01_17-10-20.wav',4,'1743498588');
/*!40000 ALTER TABLE `collectweb_mocatest` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `collectweb_pictest`
--

DROP TABLE IF EXISTS `collectweb_pictest`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `collectweb_pictest` (
  `testId` varchar(55) NOT NULL,
  `testDate` varchar(20) NOT NULL DEFAULT '0000-00-00',
  `audio` varchar(120) DEFAULT NULL,
  `record_id` int NOT NULL AUTO_INCREMENT,
  `startTime` varchar(40) DEFAULT NULL,
  PRIMARY KEY (`record_id`)
) ENGINE=InnoDB AUTO_INCREMENT=74 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `collectweb_pictest`
--

LOCK TABLES `collectweb_pictest` WRITE;
/*!40000 ALTER TABLE `collectweb_pictest` DISABLE KEYS */;
INSERT INTO `collectweb_pictest` VALUES ('11','2025-04-01','picTest/audio/PicAudio_11_2025-04-01_17-37-20.wav',73,'1743500236');
/*!40000 ALTER TABLE `collectweb_pictest` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `collectweb_pictest2`
--

DROP TABLE IF EXISTS `collectweb_pictest2`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `collectweb_pictest2` (
  `record_id` int NOT NULL AUTO_INCREMENT,
  `testId` varchar(55) NOT NULL,
  `testDate` varchar(20) DEFAULT NULL,
  `audio` longblob,
  PRIMARY KEY (`record_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `collectweb_pictest2`
--

LOCK TABLES `collectweb_pictest2` WRITE;
/*!40000 ALTER TABLE `collectweb_pictest2` DISABLE KEYS */;
/*!40000 ALTER TABLE `collectweb_pictest2` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `collectweb_questiontest`
--

DROP TABLE IF EXISTS `collectweb_questiontest`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `collectweb_questiontest` (
  `testId` varchar(55) NOT NULL,
  `testDate` varchar(20) NOT NULL DEFAULT '0000-00-00',
  `totalScore` int DEFAULT NULL,
  `audio` varchar(120) DEFAULT NULL,
  `record_id` int NOT NULL AUTO_INCREMENT,
  `startTime` varchar(40) DEFAULT NULL,
  PRIMARY KEY (`record_id`)
) ENGINE=InnoDB AUTO_INCREMENT=35 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `collectweb_questiontest`
--

LOCK TABLES `collectweb_questiontest` WRITE;
/*!40000 ALTER TABLE `collectweb_questiontest` DISABLE KEYS */;
INSERT INTO `collectweb_questiontest` VALUES ('11','2025-04-01',11,'mmse/audio/MMSEAudio_11_2025-04-01_17-09-30.wav',34,'1743498547');
/*!40000 ALTER TABLE `collectweb_questiontest` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `collectweb_user`
--

DROP TABLE IF EXISTS `collectweb_user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `collectweb_user` (
  `id` varchar(55) NOT NULL,
  `password` varchar(25) NOT NULL,
  `name` varchar(80) DEFAULT NULL,
  `gender` varchar(15) DEFAULT NULL,
  `age` varchar(20) DEFAULT NULL,
  `phonenumber` varchar(11) DEFAULT NULL,
  `education` varchar(80) DEFAULT NULL,
  `workout` varchar(20) DEFAULT NULL,
  `readnwrite` varchar(20) DEFAULT NULL,
  `sleeping` varchar(30) DEFAULT NULL,
  `smoking` varchar(6) DEFAULT NULL,
  `diet` varchar(26) DEFAULT NULL,
  `environment` varchar(28) DEFAULT NULL,
  `ADhistory` varchar(6) DEFAULT NULL,
  `disease` varchar(6) DEFAULT NULL,
  `TBI` varchar(6) DEFAULT NULL,
  `quitsmoke` varchar(6) DEFAULT NULL,
  `smokedeep` varchar(15) DEFAULT NULL,
  `salary` varchar(15) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `collectweb_user`
--

LOCK TABLES `collectweb_user` WRITE;
/*!40000 ALTER TABLE `collectweb_user` DISABLE KEYS */;
INSERT INTO `collectweb_user` VALUES ('1','11','寮犱笁','鐢?,'1969-02-05','12342434324','鍗氬＋鍙婁互涓?,'','','','宸茬粡鎴掔儫','鐢滈/鑴傝偑绛夋憚鍏ヨ繃搴?,NULL,'','','','1-5骞?,'',''),('11','11','11','','2025-03-29','13124243233','','','','','','','','','','','','',''),('22','22','collectWeb.User.id',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL),('4','11111111','43','','2024-09-21','34324343432','','','','','','','','','','鏄?,'','',''),('6','6','43543','','2024-09-21','45342353454','','姣忔湀1-2娆?,'姣忓懆1-2娆?,'','浠嶅湪鍚哥儫','',NULL,'','','','','21-30鏀?,'');
/*!40000 ALTER TABLE `collectweb_user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `django_admin_log`
--

DROP TABLE IF EXISTS `django_admin_log`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `django_admin_log` (
  `id` int NOT NULL AUTO_INCREMENT,
  `action_time` datetime(6) NOT NULL,
  `object_id` longtext,
  `object_repr` varchar(200) NOT NULL,
  `action_flag` smallint unsigned NOT NULL,
  `change_message` longtext NOT NULL,
  `content_type_id` int DEFAULT NULL,
  `user_id` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `django_admin_log_content_type_id_c4bce8eb_fk_django_co` (`content_type_id`),
  KEY `django_admin_log_user_id_c564eba6_fk_auth_user_id` (`user_id`),
  CONSTRAINT `django_admin_log_content_type_id_c4bce8eb_fk_django_co` FOREIGN KEY (`content_type_id`) REFERENCES `django_content_type` (`id`),
  CONSTRAINT `django_admin_log_user_id_c564eba6_fk_auth_user_id` FOREIGN KEY (`user_id`) REFERENCES `auth_user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `django_admin_log`
--

LOCK TABLES `django_admin_log` WRITE;
/*!40000 ALTER TABLE `django_admin_log` DISABLE KEYS */;
/*!40000 ALTER TABLE `django_admin_log` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `django_content_type`
--

DROP TABLE IF EXISTS `django_content_type`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `django_content_type` (
  `id` int NOT NULL AUTO_INCREMENT,
  `app_label` varchar(100) NOT NULL,
  `model` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `django_content_type_app_label_model_76bd3d3b_uniq` (`app_label`,`model`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `django_content_type`
--

LOCK TABLES `django_content_type` WRITE;
/*!40000 ALTER TABLE `django_content_type` DISABLE KEYS */;
INSERT INTO `django_content_type` VALUES (1,'admin','logentry'),(3,'auth','group'),(2,'auth','permission'),(4,'auth','user'),(7,'collectWeb','admin'),(9,'collectWeb','form'),(10,'collectWeb','pictest'),(11,'collectWeb','questiontest'),(8,'collectWeb','user'),(5,'contenttypes','contenttype'),(6,'sessions','session');
/*!40000 ALTER TABLE `django_content_type` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `django_migrations`
--

DROP TABLE IF EXISTS `django_migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `django_migrations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `app` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `applied` datetime(6) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `django_migrations`
--

LOCK TABLES `django_migrations` WRITE;
/*!40000 ALTER TABLE `django_migrations` DISABLE KEYS */;
INSERT INTO `django_migrations` VALUES (1,'contenttypes','0001_initial','2024-07-09 09:44:17.270973'),(2,'auth','0001_initial','2024-07-09 09:44:17.404399'),(3,'admin','0001_initial','2024-07-09 09:44:17.823572'),(4,'admin','0002_logentry_remove_auto_add','2024-07-09 09:44:17.919832'),(5,'admin','0003_logentry_add_action_flag_choices','2024-07-09 09:44:17.927832'),(6,'contenttypes','0002_remove_content_type_name','2024-07-09 09:44:17.999491'),(7,'auth','0002_alter_permission_name_max_length','2024-07-09 09:44:18.050206'),(8,'auth','0003_alter_user_email_max_length','2024-07-09 09:44:18.071181'),(9,'auth','0004_alter_user_username_opts','2024-07-09 09:44:18.078177'),(10,'auth','0005_alter_user_last_login_null','2024-07-09 09:44:18.132647'),(11,'auth','0006_require_contenttypes_0002','2024-07-09 09:44:18.135649'),(12,'auth','0007_alter_validators_add_error_messages','2024-07-09 09:44:18.141647'),(13,'auth','0008_alter_user_username_max_length','2024-07-09 09:44:18.194143'),(14,'auth','0009_alter_user_last_name_max_length','2024-07-09 09:44:18.245998'),(15,'auth','0010_alter_group_name_max_length','2024-07-09 09:44:18.261910'),(16,'auth','0011_update_proxy_permissions','2024-07-09 09:44:18.269910'),(17,'sessions','0001_initial','2024-07-09 09:44:18.288219'),(20,'collectWeb','0001_initial','2024-07-20 08:19:18.122312'),(21,'auth','0012_alter_user_first_name_max_length','2024-07-20 12:14:58.188714'),(22,'collectWeb','0002_user_adhistory_user_tbi_user_diet_user_disease_and_more','2024-07-25 02:52:09.925896'),(23,'collectWeb','0003_alter_user_diet','2024-09-15 08:38:18.585541');
/*!40000 ALTER TABLE `django_migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `django_session`
--

DROP TABLE IF EXISTS `django_session`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `django_session` (
  `session_key` varchar(40) NOT NULL,
  `session_data` longtext NOT NULL,
  `expire_date` datetime(6) NOT NULL,
  PRIMARY KEY (`session_key`),
  KEY `django_session_expire_date_a5c62663` (`expire_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `django_session`
--

LOCK TABLES `django_session` WRITE;
/*!40000 ALTER TABLE `django_session` DISABLE KEYS */;
INSERT INTO `django_session` VALUES ('5ogoin8klm8me86idw9hsj1netldl4uk','eyJyZWlkIjoiMjIiLCJBZG1pbmlkIjoiMTIzNDUiLCJpZCI6IjExIn0:1tzvAS:y934Zk79G9RJFoMV-1bDeV5yAy5qi7qOaapYlCRg_UQ','2025-04-16 10:17:56.737880'),('6fvh0u26e80ag9ywgmz2qy5aetbzhxrg','.eJyrVipKzUxRslIyVNJRgjMcU3Iz8yA8I2MTpVoAxcoJ6g:1svbKo:UxCusQW0sj3to05rH8ti4gUjx6XW0R4_tctAlfPVEX8','2024-10-15 11:46:30.463749'),('8j2pscn1qwon6bayj0es701nut1r30ji','eyJBZG1pbmlkIjoiMTIzNDUiLCJpZCI6IjEiLCJyZWlkIjoiZ3Vlc3QifQ:1sfbm5:AUB_qL8qaa9OAhqDWcRT4ap7rhFvdvmtA--T2c3rbj8','2024-09-01 09:00:33.784017'),('ggvq306a5dpkj253chopc1herenhdg5v','eyJBZG1pbmlkIjoiMTIzNDUifQ:1sfc5K:dDwvfeKmfJZiZ2H_Vtcm4zTFXBJy_pNS9EZigsdqGHU','2024-09-01 09:20:26.703596'),('jljpkqaymfos294vtqypyd9q315c1hek','.eJyrVipKzUxRslIyNDI2UdJRckzJzcyDC5gCRSAcpVoA8i8KuA:1sfb1I:5wUur6Jry4ArkkC729p_BubmNC0A3kLqvke4NOz1lpU','2024-09-01 08:12:12.337377'),('kzu914tgn370a9x9jzj0doo87ap2okee','.eJyrVipKzUxRslIyNFLSUXJMyc3Mg3KNTUyBIhCOUi0A36QKUQ:1sfbZT:TGMjLoEux9StM21dgXdhnm1yAwYDDFSRuBlYq8zgU60','2024-09-01 08:47:31.516249'),('lcp9o6d0gzelwhmkkqyx0olqx3rftbra','eyJyZWlkIjoiMjIifQ:1tzw0y:yaUEP1qjJVFuXzeU8mdtZmMCqCV0eTY6GCd4iCfr--U','2025-04-16 11:12:12.114725'),('mpo45nomsk76pelniawe1r21iq98hvh3','eyJyZWlkIjoiMSJ9:1sVQfs:gBqfkYRWSH0eQyTWistv8BPnnOadIbHpaoWzGpOjsmk','2024-08-04 07:08:04.557555'),('pvwzskp7lozm2027bja4n2prhz67qbbr','eyJyZWlkIjoiMTIifQ:1sgcEd:jeDE3LI0lcFmlVN9jzV_2kt5euGAdfLq-Ciu7eUGUBU','2024-09-04 03:42:11.297104'),('rrc2mstywmqxd7svknvzzf0t5tmdjq41','eyJyZWlkIjoiMTIiLCJBZG1pbmlkIjoiMTIzNDUifQ:1sgcCB:NQqggDpQUXWAWCrlpnMEDv67UpYumiljQb6t205kJH8','2024-09-04 03:39:39.165405'),('uc76q7pslbvup3tbwhngztg7otv90ar5','.eJyrVspMUbJSMlTSUSpKhTBBbMeU3Mw8CNfI2MRUqRYA1N8KUA:1sfcvp:GmkNUkiqse6_YxhHqCTEf9lD0babdls5f7AnI1N3HXw','2024-09-01 10:14:41.103151'),('vvss20gr4ep4zs0qi67kq9ybj50iifjt','eyJyZWlkIjoiMSIsIkFkbWluaWQiOiIxMjM0NSIsImlkIjoiNCJ9:1tKHEX:5cgGD__IfW93S6m9QXkcrmkLs44cPzV9EaN9Ke9Prrs','2024-12-22 13:22:01.952422'),('yd1yfyih1ayu5qy58w9lvzju1kp1rwtt','eyJyZWlkIjoiMTIifQ:1sgcKe:EgHUdkU5_XSJYVegHtrrdGB7jKmvf0iQBlm7b1XQJT4','2024-09-04 03:48:24.389127');
/*!40000 ALTER TABLE `django_session` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-05-20  0:28:43
