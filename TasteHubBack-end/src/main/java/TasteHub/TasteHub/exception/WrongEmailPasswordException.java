package TasteHub.TasteHub.exception;

public class WrongEmailPasswordException extends  RuntimeException{
    public WrongEmailPasswordException(){
        super("Wrong email or password");
    }
}
