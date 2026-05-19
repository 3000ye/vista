from redis import Redis, ConnectionPool


class RedisHelper:
    def __init__(self, redis_host, redis_port, redis_password):

        # 创建连接池
        self.pool = ConnectionPool(host=redis_host, port=redis_port, password=redis_password)

        # 创建 Redis 客户端，并设置 decode_responses=True
        self.redis = Redis(connection_pool=self.pool, decode_responses=True)

    def set_value(self, key, value, expire=3600 * 12):
        self.redis.set(key, value, expire)

    def get_value(self, key):
        r = self.redis.get(key)
        # self.redis.delete(key)
        if r:
            return r.decode("utf-8")
        return None
