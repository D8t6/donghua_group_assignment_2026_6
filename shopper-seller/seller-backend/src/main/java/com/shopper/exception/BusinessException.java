package com.shopper.exception;

import lombok.Getter;

/**
 * 业务异常
 *
 * <p>业务逻辑中主动抛出，由 {@link GlobalExceptionHandler} 统一捕获并转成
 * {@link com.shopper.common.Result} 返回，避免在 Service 中 try-catch 吞异常。</p>
 */
@Getter
public class BusinessException extends RuntimeException {

    /** 业务错误码，默认 400 */
    private final int code;

    public BusinessException(String message) {
        super(message);
        this.code = 400;
    }

    public BusinessException(int code, String message) {
        super(message);
        this.code = code;
    }
}