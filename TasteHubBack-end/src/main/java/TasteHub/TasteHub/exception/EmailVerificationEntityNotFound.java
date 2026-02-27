package TasteHub.TasteHub.exception;

public class EmailVerificationEntityNotFound extends RuntimeException {
    public EmailVerificationEntityNotFound() {
        super("Email Verification Token Not Found ");
    }
}
