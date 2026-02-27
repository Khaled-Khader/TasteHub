package TasteHub.TasteHub.exception;

public class VerificationTokenIsUsed extends RuntimeException {
    public VerificationTokenIsUsed(String token) {
        super("Verification Token has been used : "+token);
    }
}
