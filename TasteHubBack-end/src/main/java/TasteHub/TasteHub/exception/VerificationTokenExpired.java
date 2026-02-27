package TasteHub.TasteHub.exception;

public class VerificationTokenExpired extends RuntimeException{
    public VerificationTokenExpired(String message){
        super(message);
    }
}
