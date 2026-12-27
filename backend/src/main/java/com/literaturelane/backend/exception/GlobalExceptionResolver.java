package com.literaturelane.backend.exception;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.servlet.HandlerExceptionResolver;
import org.springframework.web.servlet.ModelAndView;
import tools.jackson.databind.json.JsonMapper;

import java.io.IOException;
import java.util.Map;

public class GlobalExceptionResolver implements HandlerExceptionResolver {

    private final JsonMapper jsonMapper;

    public GlobalExceptionResolver(JsonMapper jsonMapper) {
        this.jsonMapper = jsonMapper;
    }

    @Override
    public ModelAndView resolveException(
            HttpServletRequest request,
            HttpServletResponse response,
            Object handler,
            Exception ex
    ) {
        int status;
        String message;

        if (ex instanceof AppException appEx) {
            status = appEx.getStatus().value();
            message = String.valueOf(appEx.getMessage());
        } else {
            ex.printStackTrace();
            status = HttpStatus.INTERNAL_SERVER_ERROR.value();
            message = "Something went wrong on the server";
        }

        response.setStatus(status);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);

        try {
            response.getWriter().write(jsonMapper.writeValueAsString(
                    Map.of("status", status, "message", message)));

        } catch (IOException ioEx) {
            // If writing fails, fall back cleanly without crashing
            return new ModelAndView();
        }

        // Returning an empty ModelAndView tells Spring: "I already handled this response"
        return new ModelAndView();
    }
}