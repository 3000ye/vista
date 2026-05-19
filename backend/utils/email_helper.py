import pandas as pd
from io import BytesIO
from email import encoders
from email.header import Header
from email.mime.base import MIMEBase
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.utils import formataddr
import attrs
from typing import Optional
import smtplib

from backend.utils.logger import Logger


@attrs.define(kw_only=True, eq=False)
class EmailHelper:
    """邮箱助手：登录，发邮件，登出"""

    logger_level: str = attrs.field(default="INFO")
    logger_file: Optional[str] = attrs.field(default=None)
    logger: Logger = attrs.field(init=False)

    email_server = attrs.field(init=False)
    account: str = attrs.field(init=False)

    def __attrs_post_init__(self):
        self.logger = Logger(name="EmailHelper", level=self.logger_level, file=self.logger_file)
        self.logger.info(f"Initializing EmailHelper")

        self.email_server = smtplib.SMTP_SSL("smtp.exmail.qq.com", 465)

    def login(self, account, password):
        self.email_server.login(account, password)
        self.account: str = account

    def logout(self):
        self.email_server.quit()

    def send_email(self, subject, from_, content, to, df: pd.DataFrame=None, df_name: str=None):
        msg = MIMEMultipart()
        msg["Subject"] = subject
        msg["From"] = formataddr((from_, self.account))
        msg["To"] = formataddr(("", to))

        # 正文
        msg.attach(MIMEText(content, "plain", "utf-8"))

        # 如果有 DataFrame，添加为附件
        if df is not None:
            output = BytesIO()
            df.to_excel(output, index=False)
            output.seek(0)

            part = MIMEBase('application', 'octet-stream')
            part.set_payload(output.read())
            encoders.encode_base64(part)
            part.add_header(
                'Content-Disposition',
                'attachment',
                filename=str(Header(df_name, 'utf-8').encode())
            )
            msg.attach(part)

        # 发送邮件
        self.email_server.sendmail(self.account, to, msg.as_string())
        self.logger.info(f"Email sent to {to} with{'out' if df is None else ''} attachment")