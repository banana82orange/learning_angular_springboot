package review.spring.globalException;

import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import review.spring.DTO.response.ErrorResponse;
import review.spring.globalException.DatabaseConstraint.ConstraintMessageMapper;
import review.spring.globalException.errorType.ErrorType;

@RestControllerAdvice
public class globalException {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(MethodArgumentNotValidException ex) {

        Map<String, String> errors = ex.getBindingResult()
                .getFieldErrors()
                .stream()
                .collect(Collectors.toMap(
                        FieldError::getField,
                        FieldError::getDefaultMessage,
                        (oldVal, newVal) -> oldVal));

        return ResponseEntity.badRequest().body(
                new ErrorResponse(
                        "VALIDATION_ERROR",
                        "Validation failed",
                        ErrorType.VALIDATION,
                        errors));
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ErrorResponse> handleDataIntegrity(DataIntegrityViolationException ex) {
        String rootCause = ex.getRootCause() != null ? ex.getRootCause().getMessage() : "";

        // ค้นหา Message จาก Map โดยใช้ชื่อ Constraint ที่เจอใน Error Message
        String message = ConstraintMessageMapper.getMessage(rootCause);

        return ResponseEntity.status(HttpStatus.CONFLICT).body(
                new ErrorResponse(
                        "DB_CONFLICT",
                        message,
                        ErrorType.DATABASE,
                        null));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleUnknown(Exception ex) {
        String message = ex.getMessage();
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(
                new ErrorResponse(
                        "UNKNOWN_ERROR",
                        message,
                        ErrorType.TECHNICAL,
                        null));
    }
}
