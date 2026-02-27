package TasteHub.TasteHub.exception;

public class RefreshTokenIsNullException extends  RuntimeException{
    public RefreshTokenIsNullException(){
        super("Refresh token is null");
    }
}
