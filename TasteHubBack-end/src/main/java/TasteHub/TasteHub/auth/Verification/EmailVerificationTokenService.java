package TasteHub.TasteHub.auth.Verification;

import TasteHub.TasteHub.auth.DAOAuthentication.AuthenticationRepository;
import TasteHub.TasteHub.exception.EmailVerificationEntityNotFound;
import TasteHub.TasteHub.exception.UserNotFoundException;
import TasteHub.TasteHub.exception.VerificationTokenExpired;
import TasteHub.TasteHub.exception.VerificationTokenIsUsed;
import TasteHub.TasteHub.user.User;
import TasteHub.TasteHub.user.UserRepository;
import jakarta.mail.internet.MimeMessage;
import org.springframework.core.io.ClassPathResource;
import java.nio.charset.StandardCharsets;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class EmailVerificationTokenService {

    private final EmailVerificationTokenRepository emailVerificationTokenRepository;
    private final JavaMailSender javaMailSender;
    private final AuthenticationRepository authenticationRepository;


    public EmailVerificationTokenService(
            EmailVerificationTokenRepository emailVerificationTokenRepository,
            JavaMailSender javaMailSender,
            AuthenticationRepository authenticationRepository
            ) {
        this.emailVerificationTokenRepository = emailVerificationTokenRepository;
        this.javaMailSender = javaMailSender;
        this.authenticationRepository = authenticationRepository;

    }

    @Async
    public void sendVerificationEmail(Long id, String verificationToken) {

        User user=authenticationRepository.findById(id).orElseThrow(
                ()-> new UserNotFoundException("User not found with id " + id)
        );

        String link = "http://localhost:5173/verify/" + user.getId();

        try {
            ClassPathResource resource =
                    new ClassPathResource("templates/email/verification-email.html");

            String htmlContent = new String(
                    resource.getInputStream().readAllBytes(),
                    StandardCharsets.UTF_8
            );


            htmlContent = htmlContent
                    .replace("{{name}}", user.getName())
                    .replace("{{link}}", link);

            MimeMessage message = javaMailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(user.getEmail());
            helper.setSubject("Verify your TasteHub account");
            helper.setText(htmlContent, true);

            javaMailSender.send(message);

        } catch (Exception e) {
            throw new RuntimeException("Failed to send verification email", e);
        }
    }



    public  String verifyEmail(Long id){

            EmailVerificationToken emailVerificationToken
                    =emailVerificationTokenRepository.findByUser_Id(id)
                    .orElseThrow(
                            EmailVerificationEntityNotFound::new
                    );

            if(emailVerificationToken.isUsed()){
                throw new VerificationTokenIsUsed(emailVerificationToken.getToken());
            }

            if(emailVerificationToken.getExpiryDate().isBefore(Instant.now())){
                throw new VerificationTokenExpired("Token has expired");
            }

            User user = emailVerificationToken.getUser();
            user.setEnabled(true);

            emailVerificationTokenRepository.delete(emailVerificationToken);
            user.setEmailVerificationToken(null);
            authenticationRepository.save(user);

            return "Email verified successfully";
    }
}
