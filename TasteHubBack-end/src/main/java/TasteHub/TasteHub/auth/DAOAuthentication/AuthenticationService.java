package TasteHub.TasteHub.auth.DAOAuthentication;

import TasteHub.TasteHub.auth.DAOAuthentication.dto.*;
import TasteHub.TasteHub.auth.JWT.JWTService;
import TasteHub.TasteHub.auth.Verification.EmailVerificationToken;
import TasteHub.TasteHub.auth.Verification.EmailVerificationTokenService;
import TasteHub.TasteHub.chief.Chief;
import TasteHub.TasteHub.enums.PROVIDER;
import TasteHub.TasteHub.enums.USER_ROLE;
import TasteHub.TasteHub.exception.RefreshTokenNotValidException;
import TasteHub.TasteHub.exception.UserNotFoundException;
import TasteHub.TasteHub.refresh_token.RefreshToken;
import TasteHub.TasteHub.refresh_token.RefreshTokenRepository;
import TasteHub.TasteHub.refresh_token.RefreshTokenService;
import TasteHub.TasteHub.user.User;
import TasteHub.TasteHub.user_profile.UserProfile;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import java.time.Instant;
import java.util.Date;
import java.util.UUID;

@Service
public class AuthenticationService {
    private final BCryptPasswordEncoder bCryptPasswordEncoder;
    private final AuthenticationRepository authenticationRepository;
    private final EmailVerificationTokenService emailVerificationTokenService;
    private final AuthenticationManager authenticationManager;
    private final RefreshTokenService refreshTokenService;
    private final JWTService jwtService;
    private final UserDetailsService userDetailsService;
    private final RefreshTokenRepository refreshTokenRepository;

    public AuthenticationService(
            BCryptPasswordEncoder bCryptPasswordEncoder,
            AuthenticationRepository authenticationRepository,
            EmailVerificationTokenService emailVerificationTokenService,
            AuthenticationManager authenticationManager,
            RefreshTokenService refreshTokenService,
            JWTService jwtService,
            UserDetailsService userDetailsService,
            RefreshTokenRepository refreshTokenRepository

    ) {
        this.bCryptPasswordEncoder = bCryptPasswordEncoder;
        this.authenticationRepository = authenticationRepository;
        this.emailVerificationTokenService = emailVerificationTokenService;
        this.authenticationManager = authenticationManager;
        this.refreshTokenService = refreshTokenService;
        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
        this.refreshTokenRepository = refreshTokenRepository;
    }

    public String register(RegisterDTO register) {
        User user = User.builder()
                .email(register.email())
                .password(bCryptPasswordEncoder.encode(register.password()))
                .name(register.name())
                .provider(PROVIDER.LOCAL)
                .role(register.role())
                .build();


            UserProfile userProfile=UserProfile.builder()
                    .imageUrl(register.userProfileDTO().imageUrl())
                    .phone(register.userProfileDTO().phone())
                    .address(register.userProfileDTO().address())
                    .user(user)
                    .build();

            user.setUserProfile(userProfile);


        if(register.role() == USER_ROLE.CHIEF){
            Chief chief = Chief.builder()
                    .bio(register.bio())
                    .user(user)
                    .build();

            user.setChief(chief);
        }

        String token = UUID.randomUUID().toString();

        EmailVerificationToken emailVerificationToken=
                EmailVerificationToken.builder()
                        .token(token)
                        .user(user)
                        .expiryDate(Instant.now().plusSeconds(60*60))
                        .build();

        user.setEmailVerificationToken(emailVerificationToken);

        authenticationRepository.save(user);

        emailVerificationTokenService.sendVerificationEmail(user.getId(), token);

        return "Please verify your email address";
    }


    public LoginRegisterResponseDTO login(LoginDTO  login) {
        try{
            Authentication authentication =
                    authenticationManager.authenticate(
                            new UsernamePasswordAuthenticationToken(
                                    login.email(), login.password()
                            )
                    );
            User user=authenticationRepository.findByEmail(login.email());
            return createUserDataAfterVerify(user);

        }catch (BadCredentialsException e){
           throw  new BadCredentialsException("Invalid username or password");
        }
    }

    public String logout(String email){
        User user = authenticationRepository.findByEmail(email);
        RefreshToken refreshToken=user.getRefreshToken();
        refreshToken.setUser(null);
        user.setRefreshToken(null);
        refreshTokenRepository.delete(refreshToken);

        return "Logged out";
    }

    public CheckDTO check(String token) {
        String email=jwtService.extractEmail(token);
        UserDetails userDetails=userDetailsService.loadUserByUsername(email);
        User user=authenticationRepository.findByEmail(email);
        if(jwtService.validateToken(token,userDetails)) {

            String accessToken =jwtService.generateToken(
                    user.getEmail(),
                    user.getRole().toString(),
                    new Date(System.currentTimeMillis()+1000*60*15
            ));

            return new CheckDTO(
                new UserResponseDTO(user.getId(), user.getRole().toString()),
                    accessToken
            );
        }else{
            RefreshToken refreshToken=user.getRefreshToken();
            user.setRefreshToken(null);
            refreshTokenRepository.delete(refreshToken);
            throw new RefreshTokenNotValidException();
        }
    }

    private LoginRegisterResponseDTO createUserDataAfterVerify(User user){

        RefreshToken refreshToken=refreshTokenService.create(user);
        String accessToken=jwtService.generateToken(
                user.getEmail(),
                user.getRole().toString(),
                new Date(System.currentTimeMillis()+1000*60*15)
        );

        return new LoginRegisterResponseDTO(accessToken,refreshToken.getToken(),
                new UserResponseDTO(user.getId(),user.getRole().toString()));
    }

}
