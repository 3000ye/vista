# Vista

vista 是一个 `fastapi-react` 的 `full-stack-template`

## 目录结构

```
backend/
    api/                # API相关的目录，用于处理请求和响应
        router/         # 路由目录，定义API的路由和处理逻辑
        deps.py         # 全局路由依赖
        main.py         # 路由配置文件，设置应用的路由
    config/             # 配置目录，包含各种配置的 TOML/JSON 文件
    db/                 # 数据库相关的目录，管理数据库连接和操作
        crud/           # 数据库操作目录，包含对数据库的增删改查操作
        model/          # 数据模型目录，定义数据库表的ORM模型
    utils/              # 工具目录，包含各种辅助功能和工具函数
    
    Dockerfile          # Docker 配置文件，本地运行可参考
    requirements.txt    # Python 依赖
    run.py              # 应用入口文件，用于启动后端服务

frontend/
    src/                # 主要脚本目录，包含页面和逻辑
        assets/         # 字体和图片等媒体资源
        client/         # 相关数据结构
        components/     # 相关组件
        hooks/
        routes/         # 页面路由
        theme/          # 主题
    
    vite.config.ts      # 配置文件
    Dockerfile          # Docker 配置文件
    nginx.conf          # 线上部署 Nginx 配置文件
    package.json        # Node 依赖
```

`fuck-u-code` 代码自测：https://github.com/Done-0/fuck-u-code
