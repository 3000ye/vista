import requests
from alibabacloud_tea_openapi import models as open_api_models
from alibabacloud_dingtalk.oauth2_1_0.client import Client as dingtalkoauth2_1_0Client
from alibabacloud_dingtalk.oauth2_1_0 import models as dingtalkoauth_2__1__0_models
from alibabacloud_dingtalk.robot_1_0.client import Client as dingtalkrobot_1_0Client
from alibabacloud_dingtalk.robot_1_0 import models as dingtalkrobot__1__0_models
from alibabacloud_tea_util import models as util_models

from backend.core import base_config
from backend.utils.redis_helper import RedisHelper


redis_config = base_config["redis"]
redis_helper = RedisHelper(redis_config["HOST"], redis_config["PORT"], redis_config["PASSWORD"])
jarvis_config = base_config["jarvis"]
ossbrowser_config = base_config["ossbrowser"]


def get_access_token():
    access_token = redis_helper.get_value("dingtalk_token")
    if access_token:
        return access_token

    config = open_api_models.Config()
    config.protocol = 'https'
    config.region_id = 'central'
    client = dingtalkoauth2_1_0Client(config)

    req = dingtalkoauth_2__1__0_models.GetTokenRequest(
        client_id=jarvis_config["CLIENT_ID"],
        client_secret=jarvis_config["CLIENT_SECRET"],
        grant_type='client_credentials'
    )
    resp = client.get_token(jarvis_config["CORP_ID"], req)
    redis_helper.set_value("dingtalk_token", resp.body.access_token, expire=resp.body.expires_in)
    return resp.body.access_token

def get_user_list():
    url = "https://oapi.dingtalk.com/topapi/user/listsimple"
    params = {"access_token": get_access_token()}
    data = {
        "dept_id": jarvis_config["DEPT_ID"],
        "cursor": 0,
        "size": 100,
        "order_field": "modify_desc",
        "contain_access_limit": False,
        "language": "zh_CN"
    }

    resp = requests.post(url, params=params, json=data)
    return resp.json()["result"]["list"]

def jarvis_talk_to_user(user_ids: list, msg_key: str, msg_param: str):
    config = open_api_models.Config()
    config.protocol = 'https'
    config.region_id = 'central'
    client = dingtalkrobot_1_0Client(config)

    batch_send_otoheaders = dingtalkrobot__1__0_models.BatchSendOTOHeaders()
    batch_send_otoheaders.x_acs_dingtalk_access_token = get_access_token()
    batch_send_otorequest = dingtalkrobot__1__0_models.BatchSendOTORequest(
        robot_code=jarvis_config["ROBOT_CODE"],
        user_ids=user_ids,
        msg_key=msg_key,
        msg_param=msg_param
    )

    client.batch_send_otowith_options(batch_send_otorequest, batch_send_otoheaders, util_models.RuntimeOptions())
