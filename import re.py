import re

def convert_mysql_to_sqlite(input_file, output_file):
    with open(input_file, 'r', encoding='utf-8') as f:
        content = f.read()

    # 替换 AUTO_INCREMENT
    content = re.sub(r' AUTO_INCREMENT', '', content)

    # 替换数据类型
    content = re.sub(r'VARCHAR\(\d+\)', 'TEXT', content)
    content = re.sub(r'DATETIME', 'TEXT', content)
    content = re.sub(r'INT\(\d+\)', 'INTEGER', content)

    # 删除 LOCK TABLES 和 UNLOCK TABLES
    content = re.sub(r'LOCK TABLES .* WRITE;', '', content)
    content = re.sub(r'UNLOCK TABLES;', '', content)

    # 删除 ENGINE 和 CHARSET
    content = re.sub(r' ENGINE=InnoDB', '', content)
    content = re.sub(r' DEFAULT CHARSET=utf8', '', content)

    # 删除 KEY 和 UNIQUE KEY，替换为 UNIQUE
    content = re.sub(r',\s*UNIQUE KEY .*', '', content)
    content = re.sub(r',\s*KEY .*', '', content)

    # 删除 COLLATE
    content = re.sub(r' COLLATE .*', '', content)

    # 删除多余的等号
    content = re.sub(r'\)=', ')', content)

    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(content)

# 调用函数
convert_mysql_to_sqlite('data.sql', 'data_converted.sql')