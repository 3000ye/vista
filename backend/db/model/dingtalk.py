from sqlmodel import SQLModel


class DingTalkToSomeone(SQLModel):
    title: str
    msg: str
    to_list: list
