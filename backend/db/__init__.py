from urllib import parse
from contextlib import contextmanager
from sqlmodel import Session, create_engine
from collections.abc import Generator

from backend.core import base_config
from backend.utils.logger import Logger

logger = Logger(name=__name__)

# ========== Local MySQL ==========
local_mysql_config = base_config["mysql"]["local"]
local_mysql_url = local_mysql_config["MYSQL_URL"].format(
    user=local_mysql_config["USER"],
    password=parse.quote(local_mysql_config["PASSWORD"]),
    host=local_mysql_config["HOST"],
    port=local_mysql_config["PORT"],
    table_name=local_mysql_config["TABLE_NAME"],
)

data_vista_engine = create_engine(
    local_mysql_url,
    pool_pre_ping=True,      # 检查连接可用性
    pool_recycle=1800,       # 30分钟重置连接
    pool_size=10,            # 池大小（根据服务规模调整）
    max_overflow=5,          # 超出部分
)

def get_local_db() -> Generator[Session, None, None]:
    with Session(data_vista_engine) as session:
        yield session

@contextmanager
def get_local_client_db() -> Generator[Session, None, None]:
    with Session(data_vista_engine) as session:
        yield session
