package TasteHub.TasteHub.exception;

public class UserBlockedException extends RuntimeException {
    public UserBlockedException() {
        super("User is blocked from administrator");
    }
}
