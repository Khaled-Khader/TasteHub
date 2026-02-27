package TasteHub.TasteHub.auth.DAOAuthentication;

import TasteHub.TasteHub.auth.DAOAuthentication.dto.*;
import TasteHub.TasteHub.auth.JWT.JWTService;
import TasteHub.TasteHub.auth.Verification.EmailVerificationTokenService;
import TasteHub.TasteHub.exception.WrongEmailPasswordException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.UUID;


@RestController
@RequestMapping("auth")
public class AuthenticationController {

    private final AuthenticationService authenticationService;
    private final EmailVerificationTokenService emailVerificationTokenService;
    private final JWTService jWTService;

    public AuthenticationController(
            AuthenticationService authenticationService,
            EmailVerificationTokenService emailVerificationTokenService,
            JWTService jWTService) {
        this.authenticationService = authenticationService;
        this.emailVerificationTokenService = emailVerificationTokenService;
        this.jWTService = jWTService;
    }

    @PostMapping("register")
    public ResponseEntity<String> register(@RequestBody RegisterDTO registerDTO) {
        return ResponseEntity.ok(authenticationService.register(registerDTO));
    }

    @PostMapping("login")
    public ResponseEntity<UserResponseDTO> login(
            @RequestBody LoginDTO loginDTO,
            HttpServletResponse response
            ) {
        try{
            LoginRegisterResponseDTO login= authenticationService.login(loginDTO);

            response.setHeader("Authorization", "Bearer " +login.accessToken());

            Cookie cookie=createCookie("refreshToken",login.refreshToken(),7 * 24 * 60 * 60);
            response.addCookie(cookie);

            return ResponseEntity.ok(login.userData());
        }catch (BadCredentialsException e){
            throw new WrongEmailPasswordException();
        }
    }

    @PostMapping("logout")
    public ResponseEntity<UserResponseDTO> logout(
            HttpServletResponse response,
            HttpServletRequest request) {


        String header=request.getHeader("Authorization");
        String accessToken = header.substring("Bearer ".length());
        String email=jWTService.extractEmail(accessToken);
        String logoutToken = authenticationService.logout(email);
        Cookie cookie=createCookie("refreshToken",null,0);
        response.addCookie(cookie);
        UserResponseDTO user=new UserResponseDTO(null,null);
        return ResponseEntity.ok(user);
    }

    @GetMapping("check")
    public ResponseEntity<UserResponseDTO> check(
            @CookieValue(name = "refreshToken", required = false) String refreshToken,
            HttpServletResponse response
    ) {
        if (refreshToken == null) {
            throw new WrongEmailPasswordException();
        }

        CheckDTO user=authenticationService.check(refreshToken);
        response.setHeader("Authorization", "Bearer " +user.accessToken());
        return ResponseEntity.ok(user.user());
    }


    @GetMapping("verify")
    public ResponseEntity<String> verify(@RequestParam Long id) {
        return ResponseEntity.ok(emailVerificationTokenService.verifyEmail(id));
    }

    @PostMapping("sendVerificationEmail")
    public ResponseEntity<String> sendVerificationCode(@RequestParam Long id){
         emailVerificationTokenService.sendVerificationEmail(id, UUID.randomUUID().toString());
        return ResponseEntity.ok("email send successfully");
    }



    private Cookie createCookie(String name, String value, int maxAge) {
        Cookie cookie = new Cookie(name, value);
        cookie.setMaxAge(maxAge);
        cookie.setPath("/");
        cookie.setHttpOnly(true);
        cookie.setSecure(false);
        return cookie;
    }



}
