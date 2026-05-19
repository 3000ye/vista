from fastapi import HTTPException
from sqlmodel import Session
import traceback

from backend.utils.logger import Logger

logger = Logger(name=__name__)


def model_merge(model, db: Session):
    """
    合并 = 新增 | 更新 数据，依赖表的主键进行合并

    model: orm model
    """

    try:
        _merge = db.merge(model)
        db.commit()
        db.refresh(_merge)
        return { "code": "0", "msg": "success", "model": _merge }
    except Exception as e:
        logger.error(traceback.format_exc())
        db.rollback()
        raise HTTPException(status_code=501, detail=traceback.format_exc())
