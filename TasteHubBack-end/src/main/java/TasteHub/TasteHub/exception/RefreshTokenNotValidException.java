package TasteHub.TasteHub.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.UNAUTHORIZED)
public class RefreshTokenNotValidException extends  RuntimeException{
    public RefreshTokenNotValidException(){
        super("Refresh Token Not Valid");
    }
}
