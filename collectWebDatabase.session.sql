-- DROP TABLE IF EXISTS collectweb_user;
-- DROP TABLE IF EXISTS collectWeb_questionTest;



-- delete from collectweb_user;
-- delete from collectweb_admin;
-- delete from collectweb_picTest;
-- delete from collectWeb_questionTest;
-- delete from collectWeb_MoCATest;

-- SELECT * FROM collectWeb_picTest2;
SELECT * FROM collectWeb_picTest;
SELECT * FROM collectWeb_questionTest;
SELECT * FROM collectWeb_MoCATest;
SELECT * FROM collectweb_user;
-- SELECT * FROM collectweb_admin;

-- UPDATE collectweb_admin
-- SET password = '12345'
-- WHERE id = '12345';


-- INSERT INTO collectweb_admin (id, password)
-- VALUES ('12345','12345');
-- SELECT * FROM collectweb_admin;


-- ALTER TABLE collectWeb_questionTest ADD COLUMN record_id INT AUTO_INCREMENT PRIMARY KEY;
-- ALTER TABLE collectWeb_picTest2 ADD COLUMN record_id INT AUTO_INCREMENT PRIMARY KEY;

-- DESCRIBE collectWeb_questionTest;


-- SHOW TABLES;  -- MySQL


-- CREATE TABLE collectweb_admin (
--     id VARCHAR(25) PRIMARY KEY,
--     password VARCHAR(25)
-- );



-- MySQL
-- CREATE TABLE collectWeb_picTest2 (
--     id VARCHAR(55) PRIMARY KEY,
--     testDate VARCHAR(20) NOT NULL DEFAULT '0000-00-00',
--     audio BLOB
-- );

-- CREATE TABLE collectWeb_questionTest (
--     id VARCHAR(55) PRIMARY KEY,
--     testDate VARCHAR(20) NOT NULL DEFAULT '0000-00-00',
--     todayDate INT NULL,
--     time INT NULL,
--     audio BLOB
-- );

-- CREATE TABLE collectweb_user (
--     id VARCHAR(55) PRIMARY KEY,            -- 对应 Django 的 id 字段
--     password VARCHAR(25) NOT NULL,         -- 对应 Django 的 password 字段
--     name VARCHAR(80) DEFAULT NULL,         -- 对应 Django 的 name 字段，默认值为 NULL
--     gender VARCHAR(15) NULL,               -- 对应 Django 的 gender 字段，允许为空
--     age VARCHAR(20) NULL,                  -- 对应 Django 的 age 字段，允许为空
--     phonenumber VARCHAR(11) NULL,          -- 对应 Django 的 phonenumber 字段，允许为空
--     education VARCHAR(80) NULL,            -- 对应 Django 的 education 字段，允许为空
--     workout VARCHAR(20) NULL,              -- 对应 Django 的 workout 字段，允许为空
--     readnwrite VARCHAR(20) NULL,           -- 对应 Django 的 readnwrite 字段，允许为空
--     sleeping VARCHAR(30) NULL,             -- 对应 Django 的 sleeping 字段，允许为空
--     smoking VARCHAR(6) NULL,               -- 对应 Django 的 smoking 字段，允许为空
--     diet VARCHAR(26) NULL,                 -- 对应 Django 的 diet 字段，允许为空
--     pollution VARCHAR(28) NULL,            -- 对应 Django 的 pollution 字段，允许为空
--     environment VARCHAR(28) NULL,          -- 对应 Django 的 environment 字段，允许为空
--     ADhistory VARCHAR(6) NULL,             -- 对应 Django 的 ADhistory 字段，允许为空
--     disease VARCHAR(6) NULL,               -- 对应 Django 的 disease 字段，允许为空
--     TBI VARCHAR(6) NULL,                   -- 对应 Django 的 TBI 字段，允许为空
--     quitsmoke VARCHAR(6) NULL,             -- 对应 Django 的 quitsmoke 字段，允许为空
--     smokedeep VARCHAR(15) NULL,            -- 对应 Django 的 smokedeep 字段，允许为空
--     salary VARCHAR(15) NULL                -- 对应 Django 的 salary 字段，允许为空
-- );

