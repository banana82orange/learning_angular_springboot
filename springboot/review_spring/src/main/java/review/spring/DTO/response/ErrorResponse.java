package review.spring.DTO.response;

import java.time.LocalDateTime;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonInclude;
import review.spring.globalException.errorType.ErrorType;

import lombok.Getter;

@Getter
public class ErrorResponse {

    private String code; // ERROR CODE กลาง
    private String message; // message for show
    private ErrorType type; // BUSINESS / VALIDATION / TECHNICAL
    private LocalDateTime timestamp; // time
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Map<String, String> fieldErrors; // validation only

    public ErrorResponse(
            String code,
            String message,
            ErrorType type,
            Map<String, String> fieldErrors) {
        this.code = code;
        this.message = message;
        this.type = type;
        this.timestamp = LocalDateTime.now();
        this.fieldErrors = fieldErrors;
    }

}
