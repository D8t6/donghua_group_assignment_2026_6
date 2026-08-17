package com.shopper.common;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 统一响应体
 *
 * <p>所有接口一律返回该结构，禁止返回裸数据：</p>
 * <pre>
 * { "code": 200, "msg": "success", "data": {...}, "timestamp": 1234567890 }
 * </pre>
 *
 * <p>code 约定：200 成功 / 400 业务错误 / 401 未登录 / 403 无权限 / 404 资源不存在 / 500 服务器错误。</p>
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Result<T> {

    /** 状态码 */
    private int code;

    /** 提示信息 */
    private String msg;

    /** 业务数据（可为 null，NON_NULL 下不出字段） */
    private T data;

    /** 服务器时间戳 */
    private Long timestamp;

    public Result(int code, String msg, T data) {
        this.code = code;
        this.msg = msg;
        this.data = data;
        this.timestamp = System.currentTimeMillis();
    }

    /* ===== 成功 ===== */

    public static <T> Result<T> success(T data) {
        return new Result<>(200, "success", data);
    }

    public static <T> Result<T> success() {
        return new Result<>(200, "success", null);
    }

    /* ===== 失败 ===== */

    public static <T> Result<T> error(int code, String msg) {
        return new Result<>(code, msg, null);
    }

    public static <T> Result<T> error(String msg) {
        return new Result<>(500, msg, null);
    }
}